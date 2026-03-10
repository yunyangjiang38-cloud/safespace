import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';

import express from 'express';

import { counselorChat, nearbyClinics } from './ai.js';
import { openDb } from './db.js';
import { decryptFile, encryptToFile, ensureDir } from './evidence.js';

const app = express();
const port = Number(process.env.PORT || 8080);

app.use(express.json({ limit: '30mb' }));

const db = openDb();

function nowIso() {
  return new Date().toISOString();
}

function id(prefix = '') {
  return prefix + crypto.randomUUID();
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, time: nowIso() });
});

app.post('/api/ai/nearby-clinics', async (req, res) => {
  try {
    const { lat, lng } = req.body || {};
    if (typeof lat !== 'number' || typeof lng !== 'number' || !Number.isFinite(lat) || !Number.isFinite(lng)) {
      return res.status(400).json({ error: 'Invalid lat/lng' });
    }
    const data = await nearbyClinics({ lat, lng });
    res.json(data);
  } catch (e: any) {
    res.status(400).json({ error: e?.message || 'Bad Request' });
  }
});

app.post('/api/ai/counselor-chat', async (req, res) => {
  try {
    const body = req.body || {};
    if (typeof body.message !== 'string' || body.message.trim().length === 0) {
      return res.status(400).json({ error: 'Invalid message' });
    }
    const history = Array.isArray(body.history)
      ? body.history
          .slice(-20)
          .filter((h: any) => h && (h.role === 'user' || h.role === 'assistant') && typeof h.text === 'string' && h.text.trim())
          .map((h: any) => ({ role: h.role, text: h.text }))
      : undefined;
    const data = await counselorChat({ message: body.message, history });
    res.json(data);
  } catch (e: any) {
    res.status(400).json({ error: e?.message || 'Bad Request' });
  }
});

// --- Auth (minimal demo) ---
function hashPassword(password: string) {
  const salt = crypto.randomBytes(16).toString('base64');
  const hash = crypto.scryptSync(password, salt, 64).toString('base64');
  return `scrypt$${salt}$${hash}`;
}

function verifyPassword(password: string, stored: string) {
  const parts = stored.split('$');
  if (parts.length !== 3 || parts[0] !== 'scrypt') return false;
  const salt = parts[1];
  const expected = parts[2];
  const actual = crypto.scryptSync(password, salt, 64).toString('base64');
  return crypto.timingSafeEqual(Buffer.from(actual), Buffer.from(expected));
}

app.post('/api/auth/register', async (req, res) => {
  try {
    const body = req.body || {};
    const username = typeof body.username === 'string' ? body.username.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const password = typeof body.password === 'string' ? body.password : '';
    if (username.length < 2 || username.length > 32) return res.status(400).json({ error: 'Invalid username' });
    if (phone.length < 5 || phone.length > 32) return res.status(400).json({ error: 'Invalid phone' });
    if (password.length < 6 || password.length > 128) return res.status(400).json({ error: 'Invalid password' });

    const passwordHash = hashPassword(password);
    const userId = id('usr_');

    const stmt = db.prepare(
      `INSERT INTO users (id, username, phone, password_hash, created_at)
       VALUES (@id, @username, @phone, @password_hash, @created_at)`,
    );
    stmt.run({
      id: userId,
      username,
      phone,
      password_hash: passwordHash,
      created_at: nowIso(),
    });

    res.json({ id: userId, username, phone });
  } catch (e: any) {
    res.status(400).json({ error: e?.message || 'Bad Request' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const body = req.body || {};
    const usernameOrPhone = typeof body.usernameOrPhone === 'string' ? body.usernameOrPhone.trim() : '';
    const password = typeof body.password === 'string' ? body.password : '';
    if (!usernameOrPhone) return res.status(400).json({ error: 'Invalid usernameOrPhone' });
    if (!password) return res.status(400).json({ error: 'Invalid password' });

    const row = db
      .prepare(`SELECT id, username, phone, password_hash FROM users WHERE username = ? OR phone = ?`)
      .get(usernameOrPhone, usernameOrPhone) as
      | { id: string; username: string; phone: string; password_hash: string }
      | undefined;
    if (!row) return res.status(401).json({ error: 'Invalid credentials' });

    if (!verifyPassword(password, row.password_hash)) return res.status(401).json({ error: 'Invalid credentials' });

    // For demo, return a simple opaque token (NOT a JWT).
    const token = crypto.randomBytes(24).toString('base64url');
    res.json({ token, user: { id: row.id, username: row.username, phone: row.phone } });
  } catch (e: any) {
    res.status(400).json({ error: e?.message || 'Bad Request' });
  }
});

// --- Reports & evidence (minimal) ---
app.post('/api/reports', async (req, res) => {
  try {
    const body = req.body || {};
    const title = typeof body.title === 'string' ? body.title : null;
    const type = typeof body.type === 'string' ? body.type : null;
    const occurredOn = typeof body.occurredOn === 'string' ? body.occurredOn : null;
    const location = typeof body.location === 'string' ? body.location : null;
    const description = typeof body.description === 'string' ? body.description : null;

    const reportId = id('rpt_');
    db.prepare(
      `INSERT INTO reports (id, title, type, occurred_on, location, description, status, created_at)
       VALUES (?, ?, ?, ?, ?, ?, '处理中', ?)`,
    ).run(reportId, title, type, occurredOn, location, description, nowIso());

    if (body.evidence && typeof body.evidence === 'object') {
      const fileName = typeof body.evidence.fileName === 'string' ? body.evidence.fileName : 'evidence.bin';
      const mimeType = typeof body.evidence.mimeType === 'string' ? body.evidence.mimeType : null;
      const base64 = typeof body.evidence.base64 === 'string' ? body.evidence.base64 : '';
      const buf = base64 ? Buffer.from(base64, 'base64') : null;
      if (!buf || buf.length === 0) return res.status(400).json({ error: 'Invalid evidence' });
      if (buf.length > 20 * 1024 * 1024) return res.status(400).json({ error: 'Evidence too large' });

      const evidenceId = id('ev_');
      const outDir = path.resolve(process.cwd(), 'data', 'evidence');
      const storedName = `${evidenceId}.bin`;
      const enc = await encryptToFile({ plaintext: buf, outDir, outName: storedName });
      db.prepare(
        `INSERT INTO evidence (id, report_id, original_name, mime_type, byte_size, stored_path, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
      ).run(
        evidenceId,
        reportId,
        fileName,
        mimeType,
        enc.byteSize,
        enc.storedPath,
        nowIso(),
      );
    }

    res.json({ id: reportId });
  } catch (e: any) {
    res.status(400).json({ error: e?.message || 'Bad Request' });
  }
});

app.get('/api/reports', (_req, res) => {
  const rows = db
    .prepare(
      `SELECT id, title, created_at as date, status, outcome, description as desc
       FROM reports
       ORDER BY created_at DESC
       LIMIT 200`,
    )
    .all();
  res.json({ reports: rows });
});

app.get('/api/reports/:id', (req, res) => {
  const report = db
    .prepare(`SELECT * FROM reports WHERE id = ?`)
    .get(req.params.id);
  if (!report) return res.status(404).json({ error: 'Not found' });
  const evidence = db.prepare(`SELECT id, original_name as name, byte_size as byteSize, mime_type as mimeType, created_at as date FROM evidence WHERE report_id = ? ORDER BY created_at DESC`).all(req.params.id);
  res.json({ report, evidence });
});

app.post('/api/reports/:id/evidence', async (req, res) => {
  try {
    const body = req.body || {};
    if (!body || typeof body.base64 !== 'string') return res.status(400).json({ error: 'Missing base64' });
    const exists = db.prepare(`SELECT 1 FROM reports WHERE id = ?`).get(req.params.id);
    if (!exists) return res.status(404).json({ error: 'Not found' });

    const fileName = typeof body.fileName === 'string' ? body.fileName : 'evidence.bin';
    const mimeType = typeof body.mimeType === 'string' ? body.mimeType : null;
    const buf = Buffer.from(body.base64, 'base64');
    if (buf.length === 0) return res.status(400).json({ error: 'Invalid base64' });
    if (buf.length > 20 * 1024 * 1024) return res.status(400).json({ error: 'Evidence too large' });

    const evidenceId = id('ev_');
    const outDir = path.resolve(process.cwd(), 'data', 'evidence');
    const storedName = `${evidenceId}.bin`;
    const enc = await encryptToFile({ plaintext: buf, outDir, outName: storedName });
    db.prepare(
      `INSERT INTO evidence (id, report_id, original_name, mime_type, byte_size, stored_path, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
    ).run(
      evidenceId,
      req.params.id,
      fileName,
      mimeType,
      enc.byteSize,
      enc.storedPath,
      nowIso(),
    );
    res.json({ id: evidenceId });
  } catch (e: any) {
    res.status(400).json({ error: e?.message || 'Bad Request' });
  }
});

app.get('/api/evidence/:id/download', async (req, res) => {
  try {
    const row = db
      .prepare(`SELECT id, original_name, mime_type, stored_path FROM evidence WHERE id = ?`)
      .get(req.params.id) as { original_name: string; mime_type: string | null; stored_path: string } | undefined;
    if (!row) return res.status(404).json({ error: 'Not found' });

    const buf = await decryptFile(row.stored_path);
    res.setHeader('Content-Disposition', `attachment; filename="${encodeURIComponent(row.original_name)}"`);
    if (row.mime_type) res.setHeader('Content-Type', row.mime_type);
    res.send(buf);
  } catch (e: any) {
    res.status(400).json({ error: e?.message || 'Bad Request' });
  }
});

// --- Static frontend (production build) ---
const distDir = path.resolve(process.cwd(), 'dist');
app.use(express.static(distDir));
app.get('*', async (req, res) => {
  try {
    const indexPath = path.join(distDir, 'index.html');
    const html = await fs.readFile(indexPath, 'utf-8');
    res.setHeader('Content-Type', 'text/html; charset=utf-8').send(html);
  } catch {
    res.status(404).send('Not built. Run npm run build first.');
  }
});

async function bootstrap() {
  await ensureDir(path.resolve(process.cwd(), 'data'));
  await ensureDir(path.resolve(process.cwd(), 'data', 'evidence'));
  app.listen(port, () => {
    // eslint-disable-next-line no-console
    console.log(`API listening on http://0.0.0.0:${port}`);
  });
}

bootstrap().catch((e) => {
  // eslint-disable-next-line no-console
  console.error(e);
  process.exit(1);
});

