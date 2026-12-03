// What the relays let through, set by admins in Site settings › Network: UDP on or off, and ports to refuse.
// By default nothing is refused, as on an ordinary Linux machine; private and loopback addresses are refused
// regardless (filters in index.mjs and http-relay.mjs), so the relay never reaches the Pi or the network it is on.
import { getConfig, setConfig } from './store.mjs';

const DEFAULT = { udp: true, blockedPorts: [] };
const listeners = new Set();
let policy = { ...DEFAULT, ...getConfig('network', {}) };

export const netPolicy = () => policy;

// Called now and on every change, e.g. to set the Wisp server's options.
export function onNetPolicy(fn) {
  listeners.add(fn);
  fn(policy);
}

export function portBlocked(port) {
  return policy.blockedPorts.some((p) => (Array.isArray(p) ? port >= p[0] && port <= p[1] : port === p));
}

// "25, 465, 6000-6010" or [25, [6000, 6010]] → [25, [6000, 6010]]; throws on anything else.
export function parsePorts(v) {
  const items = Array.isArray(v) ? v : String(v ?? '').split(/[\s,]+/).filter(Boolean);
  if (items.length > 64) throw new Error('At most 64 ports or ranges.');
  return items.map((it) => {
    const m = Array.isArray(it) ? it.map(Number) : String(it).split('-').map(Number);
    const ok = (n) => Number.isInteger(n) && n >= 1 && n <= 65535;
    if (m.length === 1 && ok(m[0])) return m[0];
    if (m.length === 2 && ok(m[0]) && ok(m[1]) && m[0] <= m[1]) return m[0] === m[1] ? m[0] : m;
    throw new Error(`"${Array.isArray(it) ? it.join('-') : it}" isn't a port (1 to 65535) or a range like 6000-6010.`);
  });
}

export function setNetPolicy(change) {
  const next = { ...policy };
  if ('udp' in change) next.udp = !!change.udp;
  if ('blockedPorts' in change) next.blockedPorts = parsePorts(change.blockedPorts);
  policy = next;
  setConfig('network', policy);
  for (const fn of listeners) fn(policy);
  return policy;
}
