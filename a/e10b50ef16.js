// A ProxyTransport over plain HTTPS POSTs to the relay's /h endpoint (server/http-relay.mjs), for networks
// that stall WebSockets. Requests and answers are XOR'd with a key stream from the relay key and a nonce.
const te = new TextEncoder();
const td = new TextDecoder();

async function keyStream(key, nonce) {
  const hex = Array.from(nonce, (b) => b.toString(16).padStart(2, '0')).join('');
  return new Uint8Array(await crypto.subtle.digest('SHA-256', te.encode(`${key}:${hex}`)));
}

function xor(buf, ks, off) {
  for (let i = 0; i < buf.length; i++) buf[i] ^= ks[(off + i) & 31];
  return off + buf.length;
}

function concat(a, b) {
  const out = new Uint8Array(a.length + b.length);
  out.set(a);
  out.set(b, a.length);
  return out;
}

const NO_BODY = new Set([101, 204, 205, 304]);

// Compressed bodies are unpacked here, so the relay can pass them through as the site sent them.
const FORMAT = { gzip: 'gzip', br: 'brotli', zstd: 'zstd' };
const UNPACK = Object.keys(FORMAT).filter((z) => {
  try {
    new DecompressionStream(FORMAT[z]);
    return true;
  } catch {
    return false;
  }
});

export default class HttpTransport {
  constructor({ wisp, key }) {
    const u = new URL(wisp);
    u.protocol = u.protocol === 'ws:' ? 'http:' : 'https:';
    if (!u.pathname.endsWith('/')) u.pathname += '/';
    this.url = new URL('h', u).href;
    this.wisp = wisp;
    this.key = key || '';
    this.ready = true;
    this.tunnelled = new Set();
  }

  // libcurl in this page over one wisp connection carried by these HTTPS requests: the page does the TLS itself, as it
  // does when WebSockets work, so sites behind Cloudflare (which turns away the relay's own TLS) still answer.
  tunnel() {
    this._tunnel ??= (async () => {
      steerSockets(this);
      const { default: Libcurl } = await import(new URL('../a/16b7a79c09.js', import.meta.url).href);
      const marked = new URL(this.wisp);
      marked.username = CARRY;
      const t = new Libcurl({ wisp: marked.href });
      await t.init();
      return t;
    })();
    this._tunnel.catch(() => (this._tunnel = null));
    return this._tunnel;
  }

  async init() {
    this.ready = true;
  }

  async request(remote, method, body, headers, signal) {
    const host = /^https?:/.test(String(remote)) ? new URL(String(remote)).host : null;
    if (host && this.tunnelled.has(host)) return (await this.tunnel()).request(new URL(String(remote)), method, body, headers, signal);
    if (body != null && !(body instanceof Uint8Array)) body = new Uint8Array(await new Response(body).arrayBuffer());
    const r = await this.direct(remote, method, body, headers, signal);
    // Cloudflare refusing the relay: the same request again, by the page's own TLS, and that site that way from now on.
    if (host && (r.status === 403 || r.status === 503) && hdr(r.headers, 'server') === 'cloudflare' && !signal?.aborted) {
      try {
        const t = await this.tunnel();
        const again = await t.request(new URL(String(remote)), method, body, headers, signal);
        r.body?.cancel?.().catch?.(() => {});
        this.tunnelled.add(host);
        return again;
      } catch {}
    }
    return r;
  }

  async direct(remote, method, body, headers, signal) {
    const nonce = crypto.getRandomValues(new Uint8Array(16));
    const ks = await keyStream(this.key, nonce);
    const payload = body == null ? new Uint8Array(0) : new Uint8Array(await new Response(body).arrayBuffer());
    const info = te.encode(JSON.stringify({ u: String(remote), m: method, h: headers || [], z: UNPACK }));
    const out = new Uint8Array(20 + info.length + payload.length);
    out.set(nonce);
    new DataView(out.buffer).setUint32(16, info.length);
    out.set(info, 20);
    out.set(payload, 20 + info.length);
    xor(out.subarray(16), ks, 0);

    const r = await fetch(this.url, { method: 'POST', body: out, signal, credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer' });
    if (!r.ok) {
      const text = await r.text().catch(() => '');
      throw new Error(text || (r.status === 401 ? 'the relay key is wrong' : `relay answered ${r.status}`));
    }

    const reader = r.body.getReader();
    let off = 0;
    let buf = new Uint8Array(0);
    for (;;) {
      if (buf.length >= 4) {
        const n = new DataView(buf.buffer, buf.byteOffset).getUint32(0);
        if (buf.length >= 4 + n) break;
      }
      const { done, value } = await reader.read();
      if (done) throw new Error('the relay closed the connection');
      const chunk = new Uint8Array(value);
      off = xor(chunk, ks, off);
      buf = concat(buf, chunk);
    }
    const n = new DataView(buf.buffer, buf.byteOffset).getUint32(0);
    const meta = JSON.parse(td.decode(buf.subarray(4, 4 + n)));
    const rest = buf.subarray(4 + n);

    if (NO_BODY.has(meta.s) || method === 'HEAD') {
      reader.cancel().catch(() => {});
      return { body: null, headers: meta.h, status: meta.s, statusText: meta.t || '' };
    }
    const stream = new ReadableStream({
      start(c) {
        if (rest.length) c.enqueue(rest);
      },
      async pull(c) {
        const { done, value } = await reader.read();
        if (done) return c.close();
        const chunk = new Uint8Array(value);
        off = xor(chunk, ks, off);
        c.enqueue(chunk);
      },
      cancel(reason) {
        return reader.cancel(reason);
      },
    });
    const unpacked = meta.e && FORMAT[meta.e] ? stream.pipeThrough(new DecompressionStream(FORMAT[meta.e])) : stream;
    return { body: unpacked, headers: meta.h, status: meta.s, statusText: meta.t || '' };
  }

  // One JSON call to the relay (WebSockets carried over HTTPS use these).
  async call(u, obj, signal) {
    const r = await this.request(u, 'POST', JSON.stringify(obj), [['content-type', 'application/json']], signal);
    const json = r.body ? await new Response(r.body).json() : {};
    if (r.status !== 200) throw new Error(json.error || `relay answered ${r.status}`);
    return json;
  }

  // WebSockets through the relay over plain HTTPS: opened with one request, sent in batches, read by long-polling.
  connect(url, protocols, headers, onopen, onmessage, onclose, onerror) {
    let ops = null;
    const early = [];
    let closed = null;
    this.tunnel()
      .then((t) => {
        if (closed) return onclose(...closed);
        ops = t.connect(url, protocols, headers || [], onopen, onmessage, onclose, onerror);
        for (const d of early.splice(0)) ops[0](d);
      })
      .catch((e) => {
        onerror(e?.message || String(e));
        onclose(1006, '');
      });
    return [(data) => (ops ? ops[0](data) : early.push(data)), (code = 1000, reason = '') => (ops ? ops[1](code, reason) : (closed = [code, reason]))];
  }
}

const hdr = (h, name) => {
  if (!h) return '';
  if (Array.isArray(h)) return String(h.find(([k]) => k.toLowerCase() === name)?.[1] ?? '').toLowerCase();
  return String(h[name] ?? '').toLowerCase();
};

// The tunnel's own WebSocket is the one stand-in here: libcurl opens it with the global WebSocket, so that is wrapped
// to hand addresses marked with CARRY (as their user name) to a carried socket, and everything else to the real WebSocket untouched.
const CARRY = 'veil-carried';
let steering = null;
function steerSockets(transport) {
  if (steering) return;
  const Real = globalThis.WebSocket;
  steering = function WebSocket(url, protocols) {
    const u = new URL(String(url));
    if (u.username === CARRY) {
      u.username = '';
      return new CarriedWebSocket(u.href, protocols, { wisp: transport.wisp, key: transport.key });
    }
    return protocols === undefined ? new Real(url) : new Real(url, protocols);
  };
  steering.prototype = Real.prototype;
  Object.assign(steering, { CONNECTING: 0, OPEN: 1, CLOSING: 2, CLOSED: 3 });
  globalThis.WebSocket = steering;
}

const b64 = (u8) => {
  let s = '';
  for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000));
  return btoa(s);
};
const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

class CarriedSocket {
  constructor(transport, url, protocols, headers) {
    this.t = transport;
    this.id = null;
    this.after = 0;
    this.out = [];
    this.sending = null;
    this.done = false;
    this.ctrl = new AbortController();
    queueMicrotask(() => this.open(url, protocols, headers));
  }
  async open(url, protocols, headers) {
    try {
      const r = await this.t.call('shroud-ws:open', { url: String(url), protocols, headers }, this.ctrl.signal);
      if (this.done) return void this.t.call('shroud-ws:close', { id: r.id }).catch(() => {});
      this.id = r.id;
      this.onopen?.(r.protocol || '');
      this.flush();
      this.poll();
    } catch (e) {
      if (this.done) return;
      this.done = true;
      this.onfail?.(e.message || String(e));
      this.onend?.(1006, '');
    }
  }
  async poll() {
    let fails = 0;
    while (!this.done) {
      try {
        const r = await this.t.call('shroud-ws:poll', { id: this.id, after: this.after }, this.ctrl.signal);
        fails = 0;
        for (const m of r.msgs || []) {
          this.after = m.n;
          this.ondata?.(m.t === 'b' ? unb64(m.d).buffer : m.d);
        }
        if (r.closed) {
          this.done = true;
          return void this.onend?.(r.closed.code, r.closed.reason);
        }
      } catch (e) {
        if (this.done) return;
        // A dropped request: try again a few times before giving up on the socket.
        if (++fails > 4) {
          this.done = true;
          this.onfail?.(e.message || String(e));
          return void this.onend?.(1006, '');
        }
        await new Promise((r) => setTimeout(r, 400 * fails));
      }
    }
  }
  async send(data) {
    if (this.done) return;
    let m;
    if (typeof data === 'string') m = { t: 's', d: data };
    else if (data instanceof Blob) m = { t: 'b', d: b64(new Uint8Array(await data.arrayBuffer())) };
    else if (ArrayBuffer.isView(data)) m = { t: 'b', d: b64(new Uint8Array(data.buffer, data.byteOffset, data.byteLength)) };
    else m = { t: 'b', d: b64(new Uint8Array(data)) };
    this.out.push(m);
    this.flush();
  }
  // In order, as few requests as possible: whatever queued while one was on its way goes in the next.
  flush() {
    if (!this.id || this.sending || !this.out.length) return;
    const msgs = this.out.splice(0);
    this.sending = this.t
      .call('shroud-ws:send', { id: this.id, msgs })
      .catch(() => {})
      .finally(() => {
        this.sending = null;
        this.flush();
      });
  }
  close(code = 1000, reason = '') {
    if (this.done) return;
    this.done = true;
    const id = this.id;
    const end = () => {
      this.ctrl.abort();
      if (id) this.t.call('shroud-ws:close', { id, code, reason }).catch(() => {});
      this.onend?.(code, reason);
    };
    if (this.sending) this.sending.finally(end);
    else end();
  }
}

// A stand-in for WebSocket with the same interface, for pages that open sockets themselves (Garry's Web's hub):
// new CarriedWebSocket(url, protocols, { wisp, key }).
export class CarriedWebSocket extends EventTarget {
  static CONNECTING = 0;
  static OPEN = 1;
  static CLOSING = 2;
  static CLOSED = 3;
  constructor(url, protocols, relay) {
    super();
    this.url = String(url);
    this.readyState = 0;
    this.protocol = '';
    this.extensions = '';
    this.binaryType = 'blob';
    this.bufferedAmount = 0;
    this.onopen = this.onmessage = this.onclose = this.onerror = null;
    const s = new CarriedSocket(new HttpTransport(relay), this.url, protocols ?? [], { origin: relay.origin || location.origin, 'user-agent': navigator.userAgent });
    this.s = s;
    const fire = (type, init) => {
      const e = type === 'message' ? new MessageEvent('message', init) : type === 'close' ? new CloseEvent('close', init) : new Event(type);
      this['on' + type]?.(e);
      this.dispatchEvent(e);
    };
    s.onopen = (p) => {
      this.protocol = p;
      this.readyState = 1;
      fire('open');
    };
    s.ondata = (d) => fire('message', { data: typeof d === 'string' ? d : this.binaryType === 'arraybuffer' ? d : new Blob([d]) });
    s.onfail = () => fire('error');
    s.onend = (code, reason) => {
      if (this.readyState === 3) return;
      this.readyState = 3;
      fire('close', { code, reason, wasClean: code === 1000 });
    };
  }
  send(data) {
    if (this.readyState === 0) throw new DOMException('Still connecting', 'InvalidStateError');
    if (this.readyState !== 1) return;
    this.s.send(data);
  }
  close(code = 1000, reason = '') {
    if (this.readyState >= 2) return;
    this.readyState = 2;
    this.s.close(code, reason);
  }
}
for (const [k, v] of Object.entries({ CONNECTING: 0, OPEN: 1, CLOSING: 2, CLOSED: 3 })) CarriedWebSocket.prototype[k] = v;
