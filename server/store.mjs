// Shroud's data: one SQLite database in DATA_DIR (the service's /var/lib/shroud on the Pi), with uploaded
// images beside it in media/. Runs on Node 22's built-in SQLite.
import { DatabaseSync } from 'node:sqlite';
import { mkdirSync, statSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

export const DATA_DIR = process.env.DATA_DIR || join(process.cwd(), 'data');
export const MEDIA_DIR = join(DATA_DIR, 'media');
mkdirSync(MEDIA_DIR, { recursive: true });

export const sql = new DatabaseSync(join(DATA_DIR, 'shroud.db'));
sql.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA synchronous = NORMAL;
  PRAGMA foreign_keys = ON;
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    username TEXT NOT NULL UNIQUE COLLATE NOCASE,
    display TEXT NOT NULL,
    pass TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'member',
    disabled INTEGER NOT NULL DEFAULT 0,
    created INTEGER NOT NULL,
    seen INTEGER NOT NULL DEFAULT 0,
    invite TEXT,
    profile TEXT NOT NULL DEFAULT '{}'
  );
  CREATE TABLE IF NOT EXISTS links (
    user TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    kind TEXT NOT NULL,
    ext_id TEXT NOT NULL DEFAULT '',
    name TEXT NOT NULL DEFAULT '',
    url TEXT NOT NULL DEFAULT '',
    verified INTEGER NOT NULL DEFAULT 0,
    shown INTEGER NOT NULL DEFAULT 1,
    at INTEGER NOT NULL,
    PRIMARY KEY (user, kind)
  );
  CREATE TABLE IF NOT EXISTS invites (
    code TEXT PRIMARY KEY,
    note TEXT NOT NULL DEFAULT '',
    role TEXT NOT NULL DEFAULT 'member',
    max_uses INTEGER NOT NULL DEFAULT 1,
    uses INTEGER NOT NULL DEFAULT 0,
    expires INTEGER NOT NULL DEFAULT 0,
    created INTEGER NOT NULL,
    by TEXT,
    revoked INTEGER NOT NULL DEFAULT 0
  );
  CREATE TABLE IF NOT EXISTS sessions (
    hash TEXT PRIMARY KEY,
    user TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created INTEGER NOT NULL,
    seen INTEGER NOT NULL,
    agent TEXT NOT NULL DEFAULT ''
  );
  CREATE INDEX IF NOT EXISTS sessions_user ON sessions(user);
  CREATE TABLE IF NOT EXISTS sync (
    user TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    ns TEXT NOT NULL,
    data TEXT NOT NULL,
    rev INTEGER NOT NULL,
    at INTEGER NOT NULL,
    PRIMARY KEY (user, ns)
  );
  CREATE TABLE IF NOT EXISTS media (
    id TEXT PRIMARY KEY,
    user TEXT,
    type TEXT NOT NULL,
    size INTEGER NOT NULL,
    created INTEGER NOT NULL
  );
  CREATE TABLE IF NOT EXISTS audit (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    t INTEGER NOT NULL,
    actor TEXT,
    action TEXT NOT NULL,
    detail TEXT NOT NULL DEFAULT ''
  );
  CREATE TABLE IF NOT EXISTS config (
    k TEXT PRIMARY KEY,
    v TEXT NOT NULL
  );
`);

const cache = new Map();
// Prepared statements, made once per SQL text.
export const q = (text) => {
  let s = cache.get(text);
  if (!s) cache.set(text, (s = sql.prepare(text)));
  return s;
};

export function tx(fn) {
  sql.exec('BEGIN');
  try {
    const out = fn();
    sql.exec('COMMIT');
    return out;
  } catch (e) {
    sql.exec('ROLLBACK');
    throw e;
  }
}

export function audit(actor, action, detail = '') {
  q('INSERT INTO audit (t, actor, action, detail) VALUES (?, ?, ?, ?)').run(Date.now(), actor ?? null, action, String(detail).slice(0, 300));
  q('DELETE FROM audit WHERE id <= (SELECT id FROM audit ORDER BY id DESC LIMIT 1 OFFSET 5000)').run();
}

export function getConfig(k, fallback) {
  const r = q('SELECT v FROM config WHERE k = ?').get(k);
  return r ? JSON.parse(r.v) : fallback;
}
export function setConfig(k, v) {
  q('INSERT INTO config (k, v) VALUES (?, ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v').run(k, JSON.stringify(v));
}

export function diskUsage() {
  let total = 0;
  const walk = (d) => {
    for (const f of readdirSync(d)) {
      const p = join(d, f);
      const s = statSync(p);
      if (s.isDirectory()) walk(p);
      else total += s.size;
    }
  };
  walk(DATA_DIR);
  return total;
}
