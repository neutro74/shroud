// One interface over the two proxy engines. Each tab's iframe gets a handle with go() and decode().
// Every path is relative to where Shroud is hosted, so it works from a CDN subfolder (StaticDelivr) as well as a root.
import { settings, ui, toast } from './state.svelte.js';

export const ENGINES = {
  scramjet: { id: 'scramjet', name: 'Scramjet', blurb: 'Newest and most compatible. Rewrites pages in your browser with a WebAssembly rewriter.' },
  uv: { id: 'uv', name: 'Ultraviolet', blurb: 'The proven classic. Service worker rewriting, quick on lighter sites.' },
};

// The folder index.html was served from, e.g. https://cdn.staticdelivr.com/gh/user/shroud/cdn/
export const BASE = new URL('./', document.baseURI);
export const asset = (path) => new URL(path, BASE).href;

export const TRANSPORTS = {
  libcurl: { name: 'libcurl', path: 'vendor/libcurl/index.esm.js' },
  epoxy: { name: 'Epoxy', path: 'vendor/epoxy/index.esm.js' },
};

// Built in with VITE_WISP, so a CDN copy knows its relay; the setting overrides it.
const DEFAULT_WISP = import.meta.env.VITE_WISP || '';

// Same XOR codec Ultraviolet uses. Scramjet stringifies these into pages, so they must stay self-contained
// function expressions (method shorthand would not parse once stringified).
const xor = {
  encode: function (str) {
    if (!str) return str;
    return encodeURIComponent(
      String(str)
        .split('')
        .map((c, i) => (i % 2 ? String.fromCharCode(c.charCodeAt(0) ^ 2) : c))
        .join(''),
    );
  },
  decode: function (str) {
    if (!str) return str;
    const [input, ...search] = str.split('?');
    return (
      decodeURIComponent(input)
        .split('')
        .map((c, i) => (i % 2 ? String.fromCharCode(c.charCodeAt(0) ^ 2) : c))
        .join('') + (search.length ? '?' + search.join('?') : '')
    );
  },
};

export function wispUrl() {
  const url = settings.wisp || DEFAULT_WISP || `${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}/wisp/`;
  if (!settings.wispKey) return url;
  // The key goes in the path: transports insist the relay URL ends with a slash, so no query string.
  const u = new URL(url);
  u.pathname = u.pathname.replace(/\/?$/, '/') + encodeURIComponent(settings.wispKey) + '/';
  return u.href;
}

const scripts = new Map();
function loadScript(src) {
  if (!scripts.has(src)) {
    scripts.set(
      src,
      new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = src;
        s.onload = resolve;
        s.onerror = () => reject(new Error(`Could not load ${src}`));
        document.head.append(s);
      }),
    );
  }
  return scripts.get(src);
}

let swPromise;
export function serviceWorker() {
  swPromise ??= (async () => {
    if (!('serviceWorker' in navigator)) {
      throw new Error('This browser blocks service workers here (private window or an insecure address).');
    }
    const reg = await navigator.serviceWorker.register(asset('sw.js'), { scope: BASE.pathname, updateViaCache: 'none' });
    await navigator.serviceWorker.ready;
    return reg;
  })();
  swPromise.catch(() => (swPromise = null));
  return swPromise;
}

// One transport shared by Scramjet and Shroud's own requests (suggestions, icons).
let transportPromise;
export function transport() {
  transportPromise ??= (async () => {
    const t = TRANSPORTS[settings.transport] ?? TRANSPORTS.libcurl;
    const mod = await import(/* @vite-ignore */ asset(t.path));
    const Transport = mod.default ?? mod.LibcurlClient ?? mod.EpoxyTransport;
    const tr = new Transport({ wisp: wispUrl() });
    if (!tr.ready && tr.init) await tr.init();
    return tr;
  })();
  transportPromise.catch(() => (transportPromise = null));
  return transportPromise;
}

// A plain GET through the relay, for Shroud itself; the page has no server of its own on a CDN.
export async function relayFetch(url, { timeout = 6000 } = {}) {
  const tr = await transport();
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeout);
  try {
    // Transports never follow redirects themselves; Google's favicon service always redirects once.
    for (let hops = 0; ; hops++) {
      const r = await tr.request(new URL(url), 'GET', null, [['accept', '*/*']], ctrl.signal);
      const headers = new Headers();
      for (const [k, v] of r.headers) headers.append(k, v);
      const location = headers.get('location');
      if (r.status >= 300 && r.status < 400 && location && hops < 5) {
        url = new URL(location, url).href;
        continue;
      }
      return new Response(r.status === 204 || r.status === 304 ? null : r.body, { status: r.status, statusText: r.statusText, headers });
    }
  } finally {
    clearTimeout(timer);
  }
}

let scramjet;
async function scramjetController() {
  scramjet ??= (async () => {
    const reg = await serviceWorker();
    await loadScript(asset('vendor/scramjet/scramjet.js'));
    await loadScript(asset('vendor/controller/controller.api.js'));
    const controller = new window.$scramjetController.Controller({
      serviceworker: reg.active,
      transport: await transport(),
      config: {
        prefix: BASE.pathname + '~/sj/',
        scramjetPath: asset('vendor/scramjet/scramjet.js'),
        injectPath: asset('vendor/controller/controller.inject.js'),
        wasmPath: asset('vendor/scramjet/scramjet.wasm'),
        codec: xor,
      },
      // Source map bookkeeping only helps debugging and costs memory on every script.
      scramjetConfig: { flags: { sourcemaps: false } },
    });
    await controller.wait();
    return controller;
  })();
  scramjet.catch(() => (scramjet = null));
  return scramjet;
}

const UV_PREFIX = BASE.pathname + '~/uv/';
const BAREMUX_ADAPTER = asset('transport/baremux-adapter.js');

let bareMux;
async function uvReady() {
  bareMux ??= (async () => {
    await serviceWorker();
    const { BareMuxConnection } = await import(/* @vite-ignore */ asset('vendor/baremux/index.esm.js'));
    const conn = new BareMuxConnection(asset('vendor/baremux/worker.js'));
    await conn.setTransport(BAREMUX_ADAPTER, [{ wisp: wispUrl(), transport: settings.transport }]);
    return conn;
  })();
  bareMux.catch(() => (bareMux = null));
  return bareMux;
}

// Warms up the selected engine so the first navigation is quick, and reports status to the UI.
export async function prepare(engine = settings.engine) {
  ui.engineStatus = 'starting';
  ui.engineError = '';
  try {
    if (engine === 'uv') await uvReady();
    else await scramjetController();
    ui.engineStatus = 'ready';
  } catch (e) {
    console.error(e);
    ui.engineStatus = 'error';
    ui.engineError = e.message || String(e);
    throw e;
  }
}

// Relay or transport changed: rebuild the shared transport and hand it to both engines.
export async function setTransport() {
  transportPromise = null;
  if (scramjet) {
    const c = await scramjet;
    c.setTransport(await transport());
  }
  if (bareMux) {
    const conn = await bareMux;
    await conn.setTransport(BAREMUX_ADAPTER, [{ wisp: wispUrl(), transport: settings.transport }]);
  }
}

export async function attach(iframe, engine) {
  if (engine === 'uv') {
    await uvReady();
    return {
      engine,
      go: (url) => (iframe.src = UV_PREFIX + xor.encode(url)),
      decode(href) {
        const u = new URL(href);
        if (!u.pathname.startsWith(UV_PREFIX)) return null;
        return xor.decode(u.pathname.slice(UV_PREFIX.length) + u.search) + u.hash;
      },
    };
  }
  const controller = await scramjetController();
  const frame = controller.createFrame(iframe);
  return {
    engine,
    go: (url) => frame.go(url),
    decode(href) {
      const u = new URL(href);
      if (!u.pathname.startsWith(frame.prefix)) return null;
      try {
        return window.$scramjet.unrewriteUrl(href, frame.context);
      } catch {
        return xor.decode(u.pathname.slice(frame.prefix.length)) + u.hash;
      }
    },
  };
}

// Only the engines' own cookie stores: the origin may be shared with other sites on the same CDN.
export async function clearSiteData() {
  for (const name of ['__scramjet_controller', '__op']) indexedDB.deleteDatabase(name);
}

export function switchEngine(id) {
  if (id === settings.engine || !ENGINES[id]) return;
  settings.engine = id;
  prepare(id)
    .then(() => toast(`Now using ${ENGINES[id].name}`, { icon: 'engine' }))
    .catch((e) => toast(`${ENGINES[id].name} failed to start: ${e.message}`, { icon: 'alert', duration: 6000 }));
}
