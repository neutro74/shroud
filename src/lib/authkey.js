// The signed-in session token. It is also the relay key, so it lives apart from settings (which sync).
const K = 'shroud:auth';
let key = '';
try {
  key = localStorage.getItem(K) || '';
} catch {}
export const getKey = () => key;
export function setKey(k) {
  key = k || '';
  try {
    if (key) localStorage.setItem(K, key);
    else localStorage.removeItem(K);
  } catch {}
}
