// The signed-in account: sign-in and sign-up, calls to Shroud's API on the Pi, and syncing settings,
// pins, bookmarks and (if chosen) history between devices.
import { settings, library, history, toast, upgradeSettings } from './state.svelte.js';
import { apiTransport, wispUrl } from './engines.js';
import { getKey, setKey } from './authkey.js';

export const account = $state({
  // 'checking' while a saved session is confirmed, then 'in' or 'out'; 'offline' when the Pi can't be reached.
  status: getKey() ? 'checking' : 'out',
  user: null,
  announcement: null,
  features: {},
  links: {},
  error: '',
  sync: { busy: false, at: 0, error: '' },
});

export const isAdmin = () => account.user?.role === 'admin';

function agent() {
  const ua = navigator.userAgent;
  const os = /CrOS/.test(ua) ? 'ChromeOS' : /Windows/.test(ua) ? 'Windows' : /Mac OS X/.test(ua) ? 'macOS' : /Android/.test(ua) ? 'Android' : /iPhone|iPad/.test(ua) ? 'iOS' : /Linux/.test(ua) ? 'Linux' : 'Unknown';
  const br = /Edg\//.test(ua) ? 'Edge' : /Firefox\//.test(ua) ? 'Firefox' : /Chrome\//.test(ua) ? 'Chrome' : /Safari\//.test(ua) ? 'Safari' : 'Browser';
  return `${br} on ${os}`;
}

export class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

// One call to the API. body: an object (sent as JSON), a Blob/ArrayBuffer (sent as bytes), or nothing.
export async function api(method, path, body, { type, signal } = {}) {
  const t = await apiTransport();
  const binary = body instanceof Blob || body instanceof ArrayBuffer || ArrayBuffer.isView(body);
  const payload = body == null ? null : binary ? body : JSON.stringify(body);
  let r;
  try {
    r = await t.request(new URL('shroud-api:' + path), method, payload, [['content-type', binary ? type || body.type || 'application/octet-stream' : 'application/json'], ['x-shroud-agent', agent()]], signal);
  } catch (e) {
    if (/relay key is wrong/.test(e.message)) {
      if (getKey()) signedOut('Your session ended. Sign in again.');
      throw new ApiError(401, 'Sign in first.');
    }
    throw new ApiError(0, navigator.onLine ? 'Could not reach the Veil server.' : 'You are offline.');
  }
  const text = r.body ? await new Response(r.body).text() : '';
  let json = {};
  try {
    json = text ? JSON.parse(text) : {};
  } catch {}
  if (r.status === 401 && getKey()) signedOut('Your session ended. Sign in again.');
  if (r.status !== 200) throw new ApiError(r.status, json.error || `The server answered ${r.status}`);
  return json;
}

export function mediaUrl(id) {
  if (!id) return '';
  const base = new URL(wispUrl(''));
  base.protocol = base.protocol === 'ws:' ? 'http:' : 'https:';
  return new URL(`media/${id}`, base).href;
}

/* ---------- signing in ---------- */

function signedIn(session, user) {
  setKey(session);
  account.user = user;
  account.status = 'in';
  account.error = '';
}

function signedOut(message = '') {
  setKey('');
  account.user = null;
  account.status = 'out';
  account.error = message;
}

export async function login(username, password) {
  const r = await api('POST', '/auth/login', { username, password });
  signedIn(r.session, r.user);
  await afterSignIn();
}

export async function signup(token, username, password, display) {
  const r = await api('POST', '/auth/signup', { token, username, password, display });
  signedIn(r.session, r.user);
  await afterSignIn(true);
}

export async function logout() {
  try {
    await api('POST', '/auth/logout');
  } catch {}
  signedOut();
  // Everything that holds the old key (transports, the service worker's relay) starts over.
  location.reload();
}

// On start: confirm a saved session. Keeps the last known user if the Pi is unreachable for now.
export async function checkSession() {
  if (!getKey()) return (account.status = 'out');
  try {
    const r = await api('GET', '/auth/me');
    account.user = r.user;
    account.announcement = r.announcement;
    account.features = r.features ?? {};
    account.links = r.links ?? {};
    account.status = 'in';
    afterSignIn();
  } catch (e) {
    if (account.status !== 'out') {
      account.status = 'offline';
      account.error = e.message;
    }
  }
}

export async function refreshMe() {
  if (account.status !== 'in') return;
  try {
    const r = await api('GET', '/auth/me');
    account.user = r.user;
    account.announcement = r.announcement;
    account.features = r.features ?? {};
    account.links = r.links ?? {};
  } catch {}
}

export async function updateMe(patch) {
  const r = await api('PATCH', '/me', patch);
  account.user = r.user;
  return r.user;
}

let beat;
async function afterSignIn(fresh = false) {
  clearInterval(beat);
  beat = setInterval(() => {
    refreshMe();
    pullAll();
  }, 60_000);
  await startSync(fresh);
}

/* ---------- images ---------- */

// Pictures are scaled and re-encoded here. GIFs, WebPs (which may be animated) and short MP4/WebM videos are
// sent as they are, so animated pictures and banners keep moving.
// fit: keep the whole picture, shrunk to fit inside width × height (chat images); otherwise crop to fill it.
export async function uploadImage(file, { width, height, fit = false }) {
  const type = file?.type ?? '';
  if (!type.startsWith('image/') && !/^video\/(mp4|webm)$/.test(type)) throw new Error('Choose an image, a GIF or a short MP4 or WebM video.');
  let blob = file;
  if (type.startsWith('video/') || type === 'image/gif' || type === 'image/webp') {
    if (file.size > 10 * 1024 * 1024) throw new Error('That file is over 10 MB.');
  } else {
    const bmp = await createImageBitmap(file);
    if (fit) {
      const k = Math.min(1, width / bmp.width, height / bmp.height);
      width = Math.round(bmp.width * k);
      height = Math.round(bmp.height * k);
    }
    const scale = Math.max(width / bmp.width, height / bmp.height);
    const w = Math.round(bmp.width * scale);
    const h = Math.round(bmp.height * scale);
    const c = new OffscreenCanvas(width, height);
    c.getContext('2d').drawImage(bmp, (width - w) / 2, (height - h) / 2, w, h);
    blob = await c.convertToBlob({ type: 'image/webp', quality: 0.9 });
  }
  const r = await api('POST', '/media', blob, { type: blob.type });
  return r.id;
}

/* ---------- sync ---------- */

// What syncs, kept on this device only.
const PREFS = 'shroud:sync';
const META = 'shroud:sync-meta';
const load = (k, d) => {
  try {
    return { ...d, ...JSON.parse(localStorage.getItem(k) || '{}') };
  } catch {
    return d;
  }
};
export const syncPrefs = $state(load(PREFS, { settings: true, library: true, history: false }));
let meta = load(META, {});
const saveMeta = () => localStorage.setItem(META, JSON.stringify(meta));

// Settings that belong to this device rather than the account.
const LOCAL_SETTINGS = ['wisp', 'wispKey', 'sidebarWidth'];

const SOURCES = {
  settings: {
    read: () => Object.fromEntries(Object.entries($state.snapshot(settings)).filter(([k]) => !LOCAL_SETTINGS.includes(k))),
    apply(d) {
      for (const [k, v] of Object.entries(d ?? {})) if (!LOCAL_SETTINGS.includes(k) && k in settings) settings[k] = v;
      upgradeSettings();
    },
    merge: (local, remote) => remote,
  },
  library: {
    read: () => $state.snapshot(library),
    apply(d) {
      if (!d) return;
      library.pins = d.pins ?? [];
      library.bookmarks = d.bookmarks ?? [];
    },
    // Two devices' pins and bookmarks combine rather than one replacing the other.
    merge(local, remote) {
      const union = (a = [], b = []) => {
        const seen = new Set(a.map((x) => x.url));
        return [...a, ...b.filter((x) => !seen.has(x.url))];
      };
      return { pins: union(remote?.pins, local?.pins), bookmarks: union(remote?.bookmarks, local?.bookmarks) };
    },
  },
  history: {
    read: () => ({ items: $state.snapshot(history).items.slice(0, 2000) }),
    apply(d) {
      if (d?.items) history.items = d.items;
    },
    merge(local, remote) {
      const seen = new Set();
      return {
        items: [...(remote?.items ?? []), ...(local?.items ?? [])]
          .sort((a, b) => b.t - a.t)
          .filter((h) => !seen.has(h.url + h.t) && seen.add(h.url + h.t))
          .slice(0, 2000),
      };
    },
  },
};

let applying = false;
const lastSent = {};

async function push(ns) {
  const src = SOURCES[ns];
  let data = src.read();
  const json = JSON.stringify(data);
  if (json === lastSent[ns]) return;
  for (let tries = 0; tries < 3; tries++) {
    const r = await api('PUT', `/sync/${ns}`, { data, base: meta[ns]?.rev ?? 0 });
    if (!r.conflict) {
      meta[ns] = { rev: r.rev, at: r.at };
      lastSent[ns] = JSON.stringify(data);
      saveMeta();
      return;
    }
    data = src.merge(data, r.data);
    meta[ns] = { rev: r.rev, at: r.at };
    apply(ns, data);
  }
}

function apply(ns, data) {
  applying = true;
  try {
    SOURCES[ns].apply(data);
  } finally {
    queueMicrotask(() => (applying = false));
  }
}

async function pull(ns, { first = false } = {}) {
  const r = await api('GET', `/sync/${ns}`);
  if (!r.rev) return push(ns);
  if (r.rev === meta[ns]?.rev && !first) return;
  // The first sync on a device merges what is here with the account's copy; later ones take the account's.
  const data = first && ns !== 'settings' ? SOURCES[ns].merge(SOURCES[ns].read(), r.data) : r.data;
  apply(ns, data);
  meta[ns] = { rev: r.rev, at: r.at };
  lastSent[ns] = JSON.stringify(r.data);
  saveMeta();
  if (first && JSON.stringify(data) !== JSON.stringify(r.data)) await push(ns);
}

export async function pullAll() {
  if (account.status !== 'in') return;
  try {
    const { items } = await api('GET', '/sync');
    for (const it of items) if (syncPrefs[it.ns] && it.rev !== meta[it.ns]?.rev) await pull(it.ns);
    account.sync.at = Date.now();
    account.sync.error = '';
  } catch (e) {
    account.sync.error = e.message;
  }
}

export async function syncNow() {
  account.sync.busy = true;
  try {
    for (const ns of Object.keys(SOURCES)) if (syncPrefs[ns]) await pull(ns, { first: !meta[ns] });
    for (const ns of Object.keys(SOURCES)) if (syncPrefs[ns]) await push(ns);
    account.sync.at = Date.now();
    account.sync.error = '';
  } catch (e) {
    account.sync.error = e.message;
  } finally {
    account.sync.busy = false;
  }
}

let watching = false;
async function startSync(fresh) {
  if (fresh) meta = {};
  await syncNow();
  if (watching) return;
  watching = true;
  $effect.root(() => {
    $effect(() => localStorage.setItem(PREFS, JSON.stringify(syncPrefs)));
    for (const ns of Object.keys(SOURCES)) {
      let timer;
      $effect(() => {
        const on = syncPrefs[ns];
        const json = JSON.stringify(SOURCES[ns].read());
        if (!on || applying || account.status !== 'in' || json === lastSent[ns]) return;
        clearTimeout(timer);
        timer = setTimeout(() => push(ns).catch((e) => (account.sync.error = e.message)), ns === 'history' ? 8000 : 1500);
      });
    }
  });
}

// A document kept on this device and synced to the account (saved code, HTML projects, playlists…).
const docs = new Map();
export function syncedDoc(ns, fallback) {
  if (docs.has(ns)) return docs.get(ns);
  const local = 'shroud:doc:' + ns;
  let saved = null;
  try {
    saved = JSON.parse(localStorage.getItem(local) || 'null');
  } catch {}
  const doc = $state({ data: saved ?? fallback, ready: false });
  docs.set(ns, doc);
  api('GET', `/sync/${ns}`)
    .then((r) => {
      if (r.rev && r.data) doc.data = r.data;
    })
    .catch(() => {})
    .finally(() => (doc.ready = true));
  let timer;
  let last = '';
  $effect.root(() => {
    $effect(() => {
      const json = JSON.stringify(doc.data);
      localStorage.setItem(local, json);
      if (!doc.ready || json === last) return;
      clearTimeout(timer);
      timer = setTimeout(() => {
        last = json;
        api('PUT', `/sync/${ns}`, { data: JSON.parse(json) }).catch(() => {});
      }, 1200);
    });
  });
  return doc;
}

export function linkPopup(url) {
  const w = 520;
  const h = 680;
  const win = window.open(url, 'shroud-link', `popup,width=${w},height=${h},left=${Math.round(screen.width / 2 - w / 2)},top=${Math.round(screen.height / 2 - h / 2)}`);
  if (!win) toast('Allow popups for Veil to link accounts', { icon: 'alert' });
  return new Promise((resolve) => {
    const onMsg = (e) => {
      if (e.data && 'shroudLink' in e.data) done(!!e.data.shroudLink);
    };
    const poll = setInterval(() => win?.closed && done(null), 600);
    function done(v) {
      clearInterval(poll);
      removeEventListener('message', onMsg);
      resolve(v);
    }
    addEventListener('message', onMsg);
  });
}
