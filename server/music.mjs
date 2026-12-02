// Music for Veil's Music app: YouTube Music's catalogue (songs, albums, artists, playlists, radio and lyrics)
// through youtubei.js. Songs play as audio streams through the Pi, like YouTube's (see youtube.mjs).
import { yt } from './youtube.mjs';
import { HttpError } from './accounts.mjs';

const fail = (status, message) => {
  throw new HttpError(status, message);
};
const txt = (v) => (v == null ? '' : typeof v === 'string' ? v : (v.text ?? v.toString?.() ?? '')).trim();
const ID = /^[\w-]{11}$/;

// Pictures come in many sizes; ask for one big enough for a large cover.
function art(list) {
  const arr = Array.isArray(list) ? list : (list?.contents ?? []);
  const best = [...arr].sort((a, b) => (b.width ?? 0) - (a.width ?? 0))[0]?.url ?? null;
  if (!best) return null;
  return best.replace(/=w\d+-h\d+/, '=w400-h400').replace(/=s\d+/, '=s400');
}
const secs = (d) => (typeof d === 'number' ? d : (d?.seconds ?? (txt(d?.text ?? d) || '').split(':').reduce((a, b) => a * 60 + Number(b || 0), 0)) || 0);
const artistsOf = (n) => (n.artists ?? n.authors ?? (n.author ? [n.author] : [])).map((a) => ({ id: a.channel_id ?? a.id ?? null, name: a.name ?? txt(a) })).filter((a) => a.name);

function mnorm(n) {
  if (!n || typeof n !== 'object') return null;
  const t = n.type;
  if (t === 'PlaylistPanelVideo') {
    if (!ID.test(n.video_id ?? '')) return null;
    return { kind: 'song', id: n.video_id, title: txt(n.title), artists: artistsOf(n), album: n.album ? { id: n.album.id ?? null, name: n.album.name ?? '' } : null, duration: secs(n.duration), art: art(n.thumbnail) };
  }
  if (t === 'MusicResponsiveListItem') {
    const kind = n.item_type;
    const cols = (n.flex_columns ?? []).map((c) => txt(c.title));
    if (kind === 'song' || kind === 'video') {
      if (!ID.test(n.id ?? '')) return null;
      return { kind: 'song', id: n.id, title: n.title ?? cols[0] ?? '', artists: artistsOf(n), album: n.album ? { id: n.album.id ?? null, name: n.album.name ?? '' } : null, duration: secs(n.duration), art: art(n.thumbnail), video: kind === 'video' };
    }
    if (['album', 'artist', 'playlist'].includes(kind) && n.id) return { kind, id: n.id, title: n.title ?? n.name ?? cols[0] ?? '', sub: (cols[1] ?? '').replace(/^(Album|Single|EP|Artist|Playlist) • /, (m) => m), art: art(n.thumbnail) };
    return null;
  }
  if (t === 'MusicTwoRowItem') {
    const kind = n.item_type === 'single' || n.item_type === 'ep' ? 'album' : n.item_type;
    if (kind === 'song' || kind === 'video') return ID.test(n.id ?? '') ? { kind: 'song', id: n.id, title: txt(n.title), artists: artistsOf(n), album: null, duration: 0, art: art(n.thumbnail), sub: txt(n.subtitle) } : null;
    if (!['album', 'artist', 'playlist'].includes(kind) || !n.id) return null;
    return { kind, id: n.id, title: txt(n.title), sub: txt(n.subtitle), art: art(n.thumbnail) };
  }
  return null;
}
const all = (arr) => {
  const seen = new Set();
  return (arr ?? []).map(mnorm).filter((x) => x && !seen.has(x.kind + x.id) && seen.add(x.kind + x.id));
};
const shelf = (s) => ({ title: txt(s.header?.title ?? s.title), items: all(s.contents) });

const cache = new Map();
async function cached(key, ms, fn) {
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < ms) return hit.value;
  const value = await fn();
  cache.set(key, { at: Date.now(), value });
  if (cache.size > 400) cache.delete(cache.keys().next().value);
  return value;
}

export const musicRoutes = {
  'GET /music/search': async ({ query }) => {
    const q = String(query.q ?? '').trim().slice(0, 200);
    if (!q) fail(400, 'Search for something.');
    const m = (await yt()).music;
    const one = async (type) => all((await m.search(q, { type })).contents?.flatMap((s) => s.contents ?? []) ?? []);
    if (['song', 'album', 'artist', 'playlist'].includes(query.type)) return { items: await one(query.type) };
    const [songs, artists, albums, playlists] = await Promise.all(['song', 'artist', 'album', 'playlist'].map((t) => one(t).catch(() => [])));
    return { songs, artists: artists.slice(0, 6), albums: albums.slice(0, 10), playlists: playlists.slice(0, 10) };
  },

  'GET /music/suggest': async ({ query }) => {
    const q = String(query.q ?? '').trim().slice(0, 100);
    if (!q) return { items: [] };
    const r = await (await yt()).music.getSearchSuggestions(q).catch(() => []);
    const out = [];
    for (const sec of r ?? []) for (const it of sec.contents ?? []) if (it.suggestion) out.push(txt(it.suggestion));
    return { items: out.slice(0, 8) };
  },

  // What's on: trending songs, new releases and playlists (no account, so the same for everyone).
  'GET /music/home': () =>
    cached('home', 30 * 60e3, async () => {
      const m = (await yt()).music;
      const [ex, home] = await Promise.all([m.getExplore().catch(() => null), m.getHomeFeed().catch(() => null)]);
      const shelves = [...(ex?.sections ?? []), ...(home?.sections ?? [])]
        .map(shelf)
        .filter((s) => s.items.length >= 4 && !/episode|music video/i.test(s.title));
      return { shelves };
    }),

  'GET /music/album': ({ query }) =>
    cached('al:' + query.id, 6 * 3600e3, async () => {
      const id = String(query.id ?? '');
      if (!/^[\w-]{5,60}$/.test(id)) fail(400, 'Not an album.');
      const a = await (await yt()).music.getAlbum(id);
      const h = a.header ?? {};
      const cover = art(h.thumbnail);
      const artists = (h.strapline_text_one?.runs ?? []).filter((r) => r.endpoint?.payload?.browseId?.startsWith('UC')).map((r) => ({ id: r.endpoint.payload.browseId, name: r.text }));
      const byline = artists.length ? artists : [{ id: null, name: txt(h.strapline_text_one) }];
      const tracks = all(a.contents).map((s) => ({ ...s, art: s.art ?? cover, artists: s.artists.length ? s.artists : byline, album: { id, name: txt(h.title) } }));
      return { album: { id, title: txt(h.title), sub: txt(h.subtitle), artists: byline, art: cover, about: txt(h.description?.description ?? h.description) }, tracks };
    }),

  'GET /music/playlist': ({ query }) =>
    cached('pl:' + query.id, 3600e3, async () => {
      const id = String(query.id ?? '').replace(/^VL/, '');
      if (!/^[\w-]{5,80}$/.test(id)) fail(400, 'Not a playlist.');
      const p = await (await yt()).music.getPlaylist(id);
      const h = p.header ?? {};
      return { playlist: { id, title: txt(h.title), sub: [txt(h.subtitle), txt(h.second_subtitle)].filter(Boolean).join(' · '), art: art(h.thumbnail) }, tracks: all(p.contents) };
    }),

  'GET /music/artist': ({ query }) =>
    cached('ar:' + query.id, 6 * 3600e3, async () => {
      const id = String(query.id ?? '');
      if (!/^UC[\w-]{22}$/.test(id)) fail(400, 'Not an artist.');
      const a = await (await yt()).music.getArtist(id);
      const h = a.header ?? {};
      const shelves = (a.sections ?? []).map(shelf).filter((s) => s.items.length && !/videos|live performances/i.test(s.title));
      return { artist: { id, name: txt(h.title), about: txt(h.description), art: art(h.thumbnail), followers: txt(h.subscription_button?.subscriber_count ?? '') }, shelves };
    }),

  // Radio from a song: what plays next when the queue runs out.
  'GET /music/next': ({ query }) =>
    cached('nx:' + query.id, 3600e3, async () => {
      const id = String(query.id ?? '');
      if (!ID.test(id)) fail(400, 'Not a song.');
      const up = await (await yt()).music.getUpNext(id);
      return { tracks: all(up.contents).filter((s) => s.id !== id) };
    }),

  'GET /music/lyrics': ({ query }) =>
    cached('ly:' + query.id, 24 * 3600e3, async () => {
      const id = String(query.id ?? '');
      if (!ID.test(id)) fail(400, 'Not a song.');
      const l = await (await yt()).music.getLyrics(id).catch(() => null);
      return { text: txt(l?.description) || null, source: txt(l?.footer) || null };
    }),
};
