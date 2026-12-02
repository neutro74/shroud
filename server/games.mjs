// The Games Shard's catalog. Admins add games by address (where the game is hosted) with a cover image;
// everyone signed in can play them. A few well-made browser games from their own developers start it off.
import { randomBytes } from 'node:crypto';
import { sql, q, tx, audit } from './store.mjs';
import { HttpError, mediaInfo } from './accounts.mjs';

sql.exec(`
  CREATE TABLE IF NOT EXISTS games (
    id TEXT PRIMARY KEY, title TEXT NOT NULL, url TEXT NOT NULL, cover TEXT, description TEXT NOT NULL DEFAULT '',
    tags TEXT NOT NULL DEFAULT '', featured INTEGER NOT NULL DEFAULT 0, position INTEGER NOT NULL DEFAULT 0,
    plays INTEGER NOT NULL DEFAULT 0, added_by TEXT, created INTEGER NOT NULL
  );
`);

const SEED = [
  ['Minecraft Classic', 'https://classic.minecraft.net/', 'The original 2009 creative mode, rebuilt for the browser by Mojang. Build with friends.', 'Sandbox,Multiplayer', 1],
  ['Slow Roads', 'https://slowroads.io/', 'An endless, calm drive through landscapes that are made as you go.', 'Driving,Relaxing', 1],
  ['PolyTrack', 'https://www.kodub.com/apps/polytrack', 'A low-poly racer with a track editor and tight time trials.', 'Racing', 0],
  ['Krunker', 'https://krunker.io/', 'A fast, pixelated first-person shooter with quick matches.', 'Shooter,Multiplayer', 0],
  ['Shell Shockers', 'https://shellshock.io/', 'An online shooter where everyone is an egg.', 'Shooter,Multiplayer', 0],
  ['Smash Karts', 'https://smashkarts.io/', 'Kart battles with weapons, against other players.', 'Racing,Multiplayer', 0],
  ['TETR.IO', 'https://tetr.io/', 'Competitive falling-block puzzles, solo or online.', 'Puzzle,Multiplayer', 0],
  ['Little Alchemy 2', 'https://littlealchemy2.com/', 'Combine elements to discover hundreds of new ones.', 'Puzzle,Relaxing', 0],
];
if (!q('SELECT 1 FROM games LIMIT 1').get()) {
  tx(() => {
    SEED.forEach(([title, url, description, tags, featured], i) =>
      q('INSERT INTO games (id, title, url, description, tags, featured, position, created) VALUES (?, ?, ?, ?, ?, ?, ?, ?)').run(
        'g_' + randomBytes(6).toString('base64url'), title, url, description, tags, featured, i, Date.now(),
      ),
    );
  });
}

const fail = (status, message) => {
  throw new HttpError(status, message);
};
const text = (v, max) => (typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max) : '');
function cleanUrl(v) {
  try {
    const u = new URL(String(v).trim());
    if (u.protocol !== 'https:' && u.protocol !== 'http:') throw 0;
    return u.href;
  } catch {
    fail(400, 'Give the game’s web address (https://…).');
  }
}
const out = (g) => ({ id: g.id, title: g.title, url: g.url, cover: g.cover, description: g.description, tags: g.tags ? g.tags.split(',') : [], featured: !!g.featured, plays: g.plays });

export const gameRoutes = {
  'GET /games': () => ({ games: q('SELECT * FROM games ORDER BY featured DESC, position, created').all().map(out) }),

  'POST /games/played': ({ body }) => {
    q('UPDATE games SET plays = plays + 1 WHERE id = ?').run(String(body.id));
    return {};
  },

  'POST /admin/games/save': ({ user, body }) => {
    const title = text(body.title, 80);
    if (!title) fail(400, 'Give the game a title.');
    const fields = [title, cleanUrl(body.url), body.cover ? mediaInfo(String(body.cover))?.id ?? null : null, text(body.description, 400), (Array.isArray(body.tags) ? body.tags : String(body.tags || '').split(',')).map((t) => text(t, 24)).filter(Boolean).slice(0, 6).join(','), body.featured ? 1 : 0];
    if (body.id) {
      q('UPDATE games SET title = ?, url = ?, cover = ?, description = ?, tags = ?, featured = ? WHERE id = ?').run(...fields, String(body.id));
      audit(user.id, 'game edited', title);
      return { game: out(q('SELECT * FROM games WHERE id = ?').get(String(body.id))) };
    }
    const id = 'g_' + randomBytes(6).toString('base64url');
    const pos = (q('SELECT max(position) p FROM games').get().p ?? -1) + 1;
    q('INSERT INTO games (id, title, url, cover, description, tags, featured, position, added_by, created) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)').run(id, ...fields, pos, user.id, Date.now());
    audit(user.id, 'game added', title);
    return { game: out(q('SELECT * FROM games WHERE id = ?').get(id)) };
  },

  'POST /admin/games/delete': ({ user, body }) => {
    const g = q('SELECT title FROM games WHERE id = ?').get(String(body.id));
    q('DELETE FROM games WHERE id = ?').run(String(body.id));
    if (g) audit(user.id, 'game removed', g.title);
    return {};
  },
};
