import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';

function keyFromEnv(): Buffer {
  const raw = process.env.EVIDENCE_ENCRYPTION_KEY;
  if (!raw) throw new Error('Missing EVIDENCE_ENCRYPTION_KEY');
  const buf = Buffer.from(raw, 'base64');
  if (buf.length !== 32) throw new Error('EVIDENCE_ENCRYPTION_KEY must be 32 bytes base64');
  return buf;
}

export async function ensureDir(dirPath: string) {
  await fs.mkdir(dirPath, { recursive: true });
}

export type EncryptedFileResult = {
  storedPath: string;
  byteSize: number;
};

// File format: [12 bytes iv][16 bytes tag][ciphertext...]
export async function encryptToFile(params: {
  plaintext: Buffer;
  outDir: string;
  outName: string;
}): Promise<EncryptedFileResult> {
  const key = keyFromEnv();
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const ciphertext = Buffer.concat([cipher.update(params.plaintext), cipher.final()]);
  const tag = cipher.getAuthTag();

  await ensureDir(params.outDir);
  const storedPath = path.join(params.outDir, params.outName);
  const payload = Buffer.concat([iv, tag, ciphertext]);
  await fs.writeFile(storedPath, payload);

  return { storedPath, byteSize: payload.byteLength };
}

export async function decryptFile(storedPath: string): Promise<Buffer> {
  const key = keyFromEnv();
  const payload = await fs.readFile(storedPath);
  if (payload.length < 12 + 16) throw new Error('Invalid encrypted payload');
  const iv = payload.subarray(0, 12);
  const tag = payload.subarray(12, 28);
  const ciphertext = payload.subarray(28);
  const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
  decipher.setAuthTag(tag);
  return Buffer.concat([decipher.update(ciphertext), decipher.final()]);
}

