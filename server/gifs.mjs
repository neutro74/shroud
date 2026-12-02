// GIF search for Chat's picker, through Tenor (TENOR_KEY) or Klipy (KLIPY_KEY), whichever key is in the server's
// environment. The key stays here; the page gets only GIF addresses, whose pictures it loads through the Pi.
import { HttpError } from './accounts.mjs';

const cache = new Map();
const tenor = async (q, pos) => {
  const u = new URL(`https://tenor.googleapis.com/v2/${q ? 'search' : 'featured'}`);
  u.search = new URLSearchParams({ key: process.env.TENOR_KEY, client_key: 'veil', limit: '30', media_filter: 'gif,tinygif', contentfilter: 'medium', ...(q ? { q } : {}), ...(pos ? { pos } : {}) });
  const r = await (await fetch(u, { signal: AbortSignal.timeout(10000) })).json();
  if (r.error) throw new HttpError(502, 'GIF search failed.');
  const items = (r.results ?? []).map((g) => ({ url: g.media_formats?.gif?.url, preview: g.media_formats?.tinygif?.url ?? g.media_formats?.gif?.url, w: g.media_formats?.tinygif?.dims?.[0] ?? 1, h: g.media_formats?.tinygif?.dims?.[1] ?? 1 }));
  return { items: items.filter((g) => g.url), next: r.next || null };
};
const klipy = async (q, pos) => {
  const page = Number(pos) || 1;
  const u = new URL(`https://api.klipy.com/api/v1/${encodeURIComponent(process.env.KLIPY_KEY)}/gifs/${q ? 'search' : 'trending'}`);
  u.search = new URLSearchParams({ per_page: '30', page: String(page), customer_id: 'veil', ...(q ? { q } : {}) });
  const r = await (await fetch(u, { signal: AbortSignal.timeout(10000) })).json();
  const list = r.data?.data ?? r.data ?? [];
  const items = list.map((g) => {
    const f = g.file ?? {};
    const pick = (...sizes) => sizes.map((s) => f[s]?.gif).find((x) => x?.url);
    const big = pick('md', 'hd', 'sm');
    const small = pick('sm', 'xs', 'md');
    return { url: big?.url, preview: small?.url ?? big?.url, w: small?.width ?? 1, h: small?.height ?? 1 };
  });
  return { items: items.filter((g) => g.url), next: r.data?.has_next ? String(page + 1) : null };
};

export const gifRoutes = {
  'GET /chat/gifs': async ({ query }) => {
    const q = String(query.q ?? '').trim().slice(0, 100);
    const pos = String(query.pos ?? '').slice(0, 100);
    const use = process.env.TENOR_KEY ? tenor : process.env.KLIPY_KEY ? klipy : null;
    if (!use) throw new HttpError(503, 'GIF search isn’t set up on this server yet.');
    const key = `${q}|${pos}`;
    const hit = cache.get(key);
    if (hit && Date.now() - hit.at < 15 * 60e3) return hit.r;
    const r = await use(q, pos);
    cache.set(key, { at: Date.now(), r });
    if (cache.size > 300) cache.delete(cache.keys().next().value);
    return r;
  },
};
