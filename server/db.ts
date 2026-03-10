import path from 'node:path';
import Database from 'better-sqlite3';

export type Db = Database.Database;

const DEFAULT_DB_PATH = path.resolve(process.cwd(), 'data', 'safespace.sqlite3');

export function openDb(dbPath = process.env.DB_PATH || DEFAULT_DB_PATH): Db {
  const db = new Database(dbPath);
  db.pragma('journal_mode = WAL');

  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      username TEXT NOT NULL UNIQUE,
      phone TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS password_reset_codes (
      phone TEXT PRIMARY KEY,
      code TEXT NOT NULL,
      expires_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS ai_chat_sessions (
      id TEXT PRIMARY KEY,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS reports (
      id TEXT PRIMARY KEY,
      user_id TEXT,
      title TEXT,
      type TEXT,
      occurred_on TEXT,
      location TEXT,
      description TEXT,
      status TEXT NOT NULL DEFAULT '处理中',
      outcome TEXT,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS evidence (
      id TEXT PRIMARY KEY,
      report_id TEXT NOT NULL,
      original_name TEXT NOT NULL,
      mime_type TEXT,
      byte_size INTEGER NOT NULL,
      stored_path TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS posts (
      id TEXT PRIMARY KEY,
      user_display TEXT NOT NULL,
      content TEXT NOT NULL,
      created_at TEXT NOT NULL,
      like_count INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS post_comments (
      id TEXT PRIMARY KEY,
      post_id TEXT NOT NULL,
      user_display TEXT NOT NULL,
      content TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
  `);

  return db;
}

