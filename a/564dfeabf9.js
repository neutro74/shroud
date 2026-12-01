// Lets bare-mux (Ultraviolet) drive the newer ProxyTransport modules, which use [name, value] header lists.
import { withCache } from '../a/adc8a42b9a.js';
const MODULES = {
  epoxy: new URL('../a/a3a69af38c.js', import.meta.url).href,
  libcurl: new URL('../a/16b7a79c09.js', import.meta.url).href,
  https: new URL('../a/a614c7a415.js', import.meta.url).href,
};

function toRaw(headers) {
  const out = [];
  for (const [k, v] of Object.entries(headers || {})) {
    if (Array.isArray(v)) for (const x of v) out.push([k, String(x)]);
    else if (v != null) out.push([k, String(v)]);
  }
  return out;
}

function toObject(raw) {
  const out = {};
  for (const [k, v] of raw || []) {
    const key = k.toLowerCase();
    if (key in out) out[key] = [].concat(out[key], v);
    else out[key] = v;
  }
  return out;
}

export default class AdaptedTransport {
  constructor(opts) {
    this.opts = opts;
    this.ready = false;
    this.inner = null;
  }

  async init() {
    const mod = await import(MODULES[this.opts.transport] ?? MODULES.libcurl);
    const T = mod.default;
    const t = new T({ wisp: this.opts.wisp, key: this.opts.key });
    await t.init();
    this.inner = this.opts.cache === false ? t : withCache(t);
    this.ready = true;
  }

  async meta() {}

  async request(remote, method, body, headers, signal) {
    const r = await this.inner.request(remote, method, body, toRaw(headers), signal);
    return { ...r, headers: Array.isArray(r.headers) ? toObject(r.headers) : r.headers };
  }

  connect(url, protocols, headers, onopen, onmessage, onclose, onerror) {
    return this.inner.connect(url, protocols, toRaw(headers), (p) => onopen(p), onmessage, onclose, onerror);
  }
}
