// The assistant's saved conversations and the things it remembers about each person.
import { randomBytes } from 'node:crypto';
import { sql, q } from './store.mjs';
import { HttpError } from './accounts.mjs';

sql.exec(`
  CREATE TABLE IF NOT EXISTS ai_chats (
    id TEXT PRIMARY KEY, user TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title TEXT NOT NULL DEFAULT '', pinned INTEGER NOT NULL DEFAULT 0,
    created INTEGER NOT NULL, updated INTEGER NOT NULL, data TEXT NOT NULL DEFAULT '{}'
  );
  CREATE INDEX IF NOT EXISTS ai_chats_user ON ai_chats(user, updated);
  CREATE TABLE IF NOT EXISTS ai_memories (
    id TEXT PRIMARY KEY, user TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    text TEXT NOT NULL, created INTEGER NOT NULL
  );
`);

const fail = (status, message) => {
  throw new HttpError(status, message);
};
const MAX_CHAT = 3 * 1024 * 1024;
const MAX_MEMORIES = 200;
const clean = (v, max) => (typeof v === 'string' ? v.replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, '').slice(0, max) : '');
const validId = (v) => typeof v === 'string' && /^a_[A-Za-z0-9_-]{6,30}$/.test(v);

export const aiRoutes = {
  'GET /ai/chats': ({ user }) => ({
    chats: q('SELECT id, title, pinned, created, updated FROM ai_chats WHERE user = ? ORDER BY pinned DESC, updated DESC LIMIT 500').all(user.id).map((c) => ({ ...c, pinned: !!c.pinned })),
  }),

  'GET /ai/chats/:id': ({ user, params }) => {
    const c = q('SELECT * FROM ai_chats WHERE id = ? AND user = ?').get(params.id, user.id);
    if (!c) fail(404, 'No such conversation.');
    return { chat: { id: c.id, title: c.title, pinned: !!c.pinned, created: c.created, updated: c.updated, ...JSON.parse(c.data) } };
  },

  // Saves a whole conversation (what the page shows and what the model is sent), creating it if new.
  'PUT /ai/chats/:id': ({ user, params, body }) => {
    if (!validId(params.id)) fail(400, 'bad id');
    const data = JSON.stringify({ items: Array.isArray(body.items) ? body.items : [], api: Array.isArray(body.api) ? body.api : [] });
    if (data.length > MAX_CHAT) fail(413, 'This conversation is too long to save; start a new one.');
    const now = Date.now();
    const own = q('SELECT user FROM ai_chats WHERE id = ?').get(params.id);
    if (own && own.user !== user.id) fail(404, 'No such conversation.');
    q(`INSERT INTO ai_chats (id, user, title, pinned, created, updated, data) VALUES (?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(id) DO UPDATE SET title = excluded.title, data = excluded.data, updated = excluded.updated`).run(
      params.id, user.id, clean(body.title, 100) || 'New chat', body.pinned ? 1 : 0, now, now, data,
    );
    return { updated: now };
  },

  'POST /ai/chats/update': ({ user, body }) => {
    if ('title' in body) q('UPDATE ai_chats SET title = ? WHERE id = ? AND user = ?').run(clean(body.title, 100) || 'New chat', String(body.id), user.id);
    if ('pinned' in body) q('UPDATE ai_chats SET pinned = ? WHERE id = ? AND user = ?').run(body.pinned ? 1 : 0, String(body.id), user.id);
    return {};
  },

  'POST /ai/chats/delete': ({ user, body }) => {
    if (body.all) q('DELETE FROM ai_chats WHERE user = ?').run(user.id);
    else q('DELETE FROM ai_chats WHERE id = ? AND user = ?').run(String(body.id), user.id);
    return {};
  },

  'GET /ai/memories': ({ user }) => ({ memories: q('SELECT id, text, created FROM ai_memories WHERE user = ? ORDER BY created').all(user.id) }),

  'POST /ai/memories': ({ user, body }) => {
    const text = clean(body.text, 500).trim();
    if (!text) fail(400, 'Nothing to remember.');
    if (q('SELECT count(*) n FROM ai_memories WHERE user = ?').get(user.id).n >= MAX_MEMORIES) fail(400, 'Memory is full; forget something first.');
    const id = 'm_' + randomBytes(8).toString('base64url');
    q('INSERT INTO ai_memories (id, user, text, created) VALUES (?, ?, ?, ?)').run(id, user.id, text, Date.now());
    return { memory: { id, text, created: Date.now() } };
  },

  'POST /ai/memories/update': ({ user, body }) => {
    q('UPDATE ai_memories SET text = ? WHERE id = ? AND user = ?').run(clean(body.text, 500).trim(), String(body.id), user.id);
    return {};
  },

  'POST /ai/memories/delete': ({ user, body }) => {
    if (body.all) q('DELETE FROM ai_memories WHERE user = ?').run(user.id);
    else q('DELETE FROM ai_memories WHERE id = ? AND user = ?').run(String(body.id), user.id);
    return {};
  },
};
