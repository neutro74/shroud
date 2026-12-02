// The YouTube app's state: where you are in it, and your library (subscriptions, watch later, liked, playlists,
// history with where you stopped), kept with your account. Pictures and streams come through the Pi.
import { api, syncedDoc } from './account.svelte.js';
import { wispUrl } from './engines.js';
import { getKey } from './authkey.js';
import { ui } from './state.svelte.js';

export const lib = syncedDoc('youtube', { subs: [], later: [], liked: [], lists: [], history: [] });

// The page you're on, and the ones behind it (Back).
export const yt = $state({ view: { name: 'home' }, back: [] });
export function nav(view) {
  yt.back = [...yt.back.slice(-30), yt.view];
  yt.view = view;
  document.querySelector('.yt-main')?.scrollTo({ top: 0 });
}
export function goBack() {
  if (yt.back.length) yt.view = yt.back.pop();
  else yt.view = { name: 'home' };
}
// From anywhere in Veil (a link in Chat, say): open the app on a video.
export function openVideo(id, t = 0) {
  ui.app = 'youtube';
  nav({ name: 'watch', id, t });
}

function base() {
  const u = new URL(wispUrl(''));
  u.protocol = u.protocol === 'ws:' ? 'http:' : 'https:';
  return u.href.replace(/\/?$/, '/');
}
// Anything the Pi serves itself, by its path under the relay (pictures, emoticons).
export const piUrl = (path) => base() + path;
export const thumb = (id, size = 'mqdefault') => `${base()}yti/${id}/${size}.jpg`;
export const pic = (url) => (url ? `${base()}yti/u?${encodeURIComponent(url.startsWith('//') ? 'https:' + url : url)}` : null);
export const audioOf = (id) => `${base()}yt/${encodeURIComponent(getKey())}/${id}/audio`;
export const stream = (id, itag) => `${base()}yt/${encodeURIComponent(getKey())}/${id}/${itag}`;
export const download = (id, q) => `${base()}yt/${encodeURIComponent(getKey())}/${id}/download?q=${q}`;

// A video as kept in the library: just what a card needs.
export const slim = (v) => ({ id: v.id, title: v.title, channel: { id: v.channel?.id ?? null, name: v.channel?.name ?? '', avatar: v.channel?.avatar ?? null }, duration: v.duration ?? '', views: v.views ?? '', published: v.published ?? '' });

export const isSub = (id) => lib.data.subs.some((c) => c.id === id);
export function toggleSub(c) {
  lib.data.subs = isSub(c.id) ? lib.data.subs.filter((x) => x.id !== c.id) : [{ id: c.id, name: c.name, avatar: c.avatar ?? null }, ...lib.data.subs];
}
export const inList = (key, id) => lib.data[key].some((v) => v.id === id);
export function toggleIn(key, v) {
  lib.data[key] = inList(key, v.id) ? lib.data[key].filter((x) => x.id !== v.id) : [slim(v), ...lib.data[key]];
}
export function newList(name, v = null) {
  const l = { id: 'l' + Math.random().toString(36).slice(2, 9), name: name.trim() || 'Playlist', videos: v ? [slim(v)] : [] };
  lib.data.lists = [l, ...lib.data.lists];
  return l;
}
export function toggleInList(l, v) {
  l.videos = l.videos.some((x) => x.id === v.id) ? l.videos.filter((x) => x.id !== v.id) : [...l.videos, slim(v)];
}
// Where you stopped in a video, kept with the history.
export function watched(v, t = 0, dur = 0) {
  const prev = lib.data.history.filter((h) => h.video.id !== v.id);
  lib.data.history = [{ video: slim(v), at: Date.now(), t: Math.floor(t), dur: Math.floor(dur) }, ...prev].slice(0, 200);
}
export const resumeAt = (id) => {
  const h = lib.data.history.find((x) => x.video.id === id);
  return h && h.dur && h.t > 10 && h.t < h.dur - 15 ? h.t : 0;
};

// Small caches so going back is instant.
const cache = new Map();
export async function get(path) {
  const hit = cache.get(path);
  if (hit && Date.now() - hit.at < 10 * 60e3) return hit.r;
  const r = await api('GET', path);
  cache.set(path, { at: Date.now(), r });
  if (cache.size > 120) cache.delete(cache.keys().next().value);
  return r;
}

export const fmtCount = (n) => (n == null ? '' : n >= 1e9 ? (n / 1e9).toFixed(1).replace(/\.0$/, '') + 'B' : n >= 1e6 ? (n / 1e6).toFixed(1).replace(/\.0$/, '') + 'M' : n >= 1e3 ? (n / 1e3).toFixed(1).replace(/\.0$/, '') + 'K' : String(n));
export function fmtTime(s) {
  s = Math.max(0, Math.floor(s || 0));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const ss = String(s % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${ss}` : `${m}:${ss}`;
}

// Pictures from the Pi: fade in once loaded, and try again (twice, a moment apart) if one fails on the way.
export function ytimg(node) {
  let tries = 0;
  let timer;
  const shown = () => {
    node.style.opacity = '1';
  };
  const failed = () => {
    if (tries >= 2) return;
    tries++;
    const src = node.getAttribute('src') || '';
    timer = setTimeout(() => {
      node.src = src.includes('/yti/u') ? src.replace(/\/yti\/u(\/\d+)?\?/, `/yti/u/${tries}?`) : src.replace(/(\?r=\d+)?$/, `?r=${tries}`);
    }, 1200 * tries);
  };
  node.style.transition = 'opacity 320ms ease, transform 500ms var(--ease)';
  if (!(node.complete && node.naturalWidth)) node.style.opacity = '0';
  node.addEventListener('load', shown);
  node.addEventListener('error', failed);
  return {
    destroy() {
      clearTimeout(timer);
      node.removeEventListener('load', shown);
      node.removeEventListener('error', failed);
    },
  };
}
