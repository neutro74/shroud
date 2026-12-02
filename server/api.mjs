// Shroud's own API. Requests arrive through the HTTPS relay as the address shroud-api:/<path>, scrambled
// like any page, so a filter sees nothing it can match. Bodies are JSON, except uploads (raw bytes).
import { routes as accountRoutes, PUBLIC, HttpError } from './accounts.mjs';
import { linkRoutes } from './link.mjs';
import { chatRoutes } from './chat.mjs';
import { noteRoutes } from './notes.mjs';
import { youtubeRoutes } from './youtube.mjs';
import { musicRoutes } from './music.mjs';
import { gifRoutes } from './gifs.mjs';
import { aiRoutes } from './aichats.mjs';
import { codeRoutes } from './code.mjs';
import { gameRoutes } from './games.mjs';

const table = [];
export function addRoutes(map) {
  for (const [key, fn] of Object.entries(map)) {
    const [method, path] = key.split(' ');
    const names = [];
    const re = new RegExp('^' + path.replace(/:([a-z]+)/g, (_, n) => (names.push(n), '([^/]+)')) + '$');
    table.push({ key, method, re, names, fn, admin: path.startsWith('/admin/'), public: PUBLIC.has(key) });
  }
}
addRoutes(accountRoutes);
addRoutes(linkRoutes);
addRoutes(chatRoutes);
addRoutes(noteRoutes);
addRoutes(youtubeRoutes);
addRoutes(musicRoutes);
addRoutes(gifRoutes);
addRoutes(aiRoutes);
addRoutes(codeRoutes);
addRoutes(gameRoutes);

// auth: what the relay key resolved to (see accounts.resolveKey). Returns { status, json }.
export async function handleApi({ auth, method, address, raw, headers, ip, signal }) {
  let url;
  try {
    url = new URL(address.replace(/^shroud-api:/, 'http://api'));
  } catch {
    return { status: 400, json: { error: 'bad address' } };
  }
  const path = url.pathname.replace(/\/+$/, '') || '/';
  let route;
  let match;
  for (const r of table) {
    if (r.method !== method) continue;
    match = r.re.exec(path);
    if (match) {
      route = r;
      break;
    }
  }
  if (!route) return { status: 404, json: { error: 'Not found' } };
  const user = auth?.kind === 'user' ? auth.user : null;
  if (!route.public && !user) return { status: 401, json: { error: 'Sign in first.' } };
  if (route.admin && user?.role !== 'admin') return { status: 403, json: { error: 'Admins only.' } };
  const type = headers.find?.(([k]) => k.toLowerCase() === 'content-type')?.[1] ?? '';
  let body = {};
  if (/json/.test(type) && raw?.length) {
    try {
      body = JSON.parse(Buffer.from(raw).toString('utf8'));
    } catch {
      return { status: 400, json: { error: 'bad JSON' } };
    }
  }
  const params = Object.fromEntries(route.names.map((n, i) => [n, decodeURIComponent(match[i + 1])]));
  const agent = headers.find?.(([k]) => k.toLowerCase() === 'x-shroud-agent')?.[1] ?? '';
  try {
    const json = await route.fn({ auth, user, body, raw, params, query: Object.fromEntries(url.searchParams), ip, agent, signal });
    return { status: 200, json: json ?? {} };
  } catch (e) {
    if (e instanceof HttpError || e.status) return { status: e.status, json: { error: e.message } };
    console.error('shroud api:', route.key, e);
    return { status: 500, json: { error: 'Something went wrong on the server.' } };
  }
}
