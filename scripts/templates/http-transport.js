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
    this.key = key || '';
    this.ready = true;
  }

  async init() {
    this.ready = true;
  }

  async request(remote, method, body, headers, signal) {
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

  connect(url, protocols, headers, onopen, onmessage, onclose, onerror) {
    setTimeout(() => {
      onerror('This network blocks WebSockets, so live connections are off.');
      onclose(1006, '');
    });
    return [() => {}, () => {}];
  }
}
