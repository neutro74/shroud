// The notification center: what happened while you weren't looking (mentions, direct messages, friend requests),
// kept per person until they clear it. New ones reach open pages as a 'note' event.
import { sql, q } from './store.mjs';
import { emit } from './live.mjs';

sql.exec(`
  CREATE TABLE IF NOT EXISTS notes (
    id INTEGER PRIMARY KEY AUTOINCREMENT, user TEXT NOT NULL, kind TEXT NOT NULL, key TEXT,
    data TEXT NOT NULL DEFAULT '{}', count INTEGER NOT NULL DEFAULT 1, at INTEGER NOT NULL, read INTEGER NOT NULL DEFAULT 0
  );
  CREATE INDEX IF NOT EXISTS notes_user ON notes (user, at);
`);

const KEEP = 100;
const out = (n) => ({ id: n.id, kind: n.kind, data: JSON.parse(n.data), count: n.count, at: n.at, read: !!n.read });

// key: notes with the same key fold into one while unread (a DM conversation, say), counting up.
export function notify(user, kind, data, { key = null } = {}) {
  const now = Date.now();
  const prev = key ? q('SELECT * FROM notes WHERE user = ? AND key = ? AND read = 0').get(user, key) : null;
  let id;
  if (prev) {
    q('UPDATE notes SET data = ?, count = count + 1, at = ? WHERE id = ?').run(JSON.stringify(data), now, prev.id);
    id = prev.id;
  } else {
    id = Number(q('INSERT INTO notes (user, kind, key, data, at) VALUES (?, ?, ?, ?, ?)').run(user, kind, key, JSON.stringify(data), now).lastInsertRowid);
    q('DELETE FROM notes WHERE user = ? AND id NOT IN (SELECT id FROM notes WHERE user = ? ORDER BY at DESC LIMIT ?)').run(user, user, KEEP);
  }
  emit([user], 'note', { note: out(q('SELECT * FROM notes WHERE id = ?').get(id)) });
}

// Notes about something that is no longer pending (a request that was answered) go away.
export function unnotify(user, key) {
  const gone = q('SELECT id FROM notes WHERE user = ? AND key = ?').all(user, key).map((r) => r.id);
  if (!gone.length) return;
  q('DELETE FROM notes WHERE user = ? AND key = ?').run(user, key);
  emit([user], 'notes', { removed: gone });
}

// Opening the conversation or channel a note is about counts as reading it.
export function readKey(user, key) {
  const ids = q('SELECT id FROM notes WHERE user = ? AND key = ? AND read = 0').all(user, key).map((r) => r.id);
  if (!ids.length) return;
  q('UPDATE notes SET read = 1 WHERE user = ? AND key = ?').run(user, key);
  emit([user], 'notes', { read: ids });
}

export const noteRoutes = {
  'GET /notes': ({ user }) => ({ notes: q('SELECT * FROM notes WHERE user = ? ORDER BY at DESC LIMIT ?').all(user.id, KEEP).map(out) }),

  'POST /notes/read': ({ user, body }) => {
    const ids = Array.isArray(body.ids) ? body.ids.map(Number).filter(Number.isFinite) : null;
    if (ids) for (const id of ids) q('UPDATE notes SET read = 1 WHERE user = ? AND id = ?').run(user.id, id);
    else q('UPDATE notes SET read = 1 WHERE user = ?').run(user.id);
    emit([user.id], 'notes', ids ? { read: ids } : { allRead: true });
    return {};
  },

  'POST /notes/clear': ({ user, body }) => {
    if (body.id != null) q('DELETE FROM notes WHERE user = ? AND id = ?').run(user.id, Number(body.id));
    else q('DELETE FROM notes WHERE user = ?').run(user.id);
    emit([user.id], 'notes', body.id != null ? { removed: [Number(body.id)] } : { cleared: true });
    return {};
  },
};
