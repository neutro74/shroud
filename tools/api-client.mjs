// Calls Shroud's API from Node the way the page does (framed and scrambled over the HTTPS relay), for tests.
import { createHash, randomBytes } from 'node:crypto';
const BASE = process.env.BASE || 'http://127.0.0.1:8790';
export async function api(key, method, path, body, type = 'application/json') {
  const nonce = randomBytes(16);
  const ks = createHash('sha256').update(`${key}:${nonce.toString('hex')}`).digest();
  const raw = body == null ? Buffer.alloc(0) : Buffer.isBuffer(body) ? body : Buffer.from(JSON.stringify(body));
  const info = Buffer.from(JSON.stringify({ u: 'shroud-api:' + path, m: method, h: [['content-type', type]], z: [] }));
  const plain = Buffer.concat([Buffer.alloc(4), info, raw]);
  plain.writeUInt32BE(info.length, 0);
  for (let i = 0; i < plain.length; i++) plain[i] ^= ks[i & 31];
  const r = await fetch(`${BASE}/wisp/${encodeURIComponent(key)}/h`, { method: 'POST', body: Buffer.concat([nonce, plain]) });
  if (r.status !== 200) return { http: r.status };
  const b = Buffer.from(await r.arrayBuffer());
  for (let i = 0; i < b.length; i++) b[i] ^= ks[i & 31];
  const n = b.readUInt32BE(0);
  const meta = JSON.parse(b.subarray(4, 4 + n));
  return { s: meta.s, ...JSON.parse(b.subarray(4 + n).toString() || '{}') };
}
