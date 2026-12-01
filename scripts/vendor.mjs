// Copies the proxy engines' browser files into public/vendor so Vite ships them untouched.
import { cpSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const nm = join(root, 'node_modules');
const out = join(root, 'public', 'vendor');

const files = {
  scramjet: ['@mercuryworkshop/scramjet/dist', ['scramjet.js', 'scramjet.wasm']],
  controller: ['@mercuryworkshop/scramjet-controller/dist', ['controller.api.js', 'controller.inject.js', 'controller.sw.js']],
  uv: ['@titaniumnetwork-dev/ultraviolet/dist', ['uv.bundle.js', 'uv.client.js', 'uv.handler.js', 'uv.sw.js']],
  baremux: ['@mercuryworkshop/bare-mux/dist', ['index.js', 'index.mjs', 'worker.js']],
  epoxy: ['@mercuryworkshop/epoxy-transport/dist', ['index.mjs', 'index.js']],
  libcurl: ['@mercuryworkshop/libcurl-transport/dist', ['index.mjs', 'index.js']],
};

// Chrome DevTools frontend (from Chii) and the in-page protocol engine it talks to.
const trees = { devtools: 'chii/public/front_end' };
files.chobitsu = ['chobitsu/dist', ['chobitsu.js']];

rmSync(out, { recursive: true, force: true });
for (const [name, dir] of Object.entries(trees)) {
  cpSync(join(nm, dir), join(out, name), { recursive: true, filter: (src) => !/[\\/](Tests\.js|legacy_test_runner|integration_test_runner\.html)$/.test(src) });
}
for (const [name, [dir, list]] of Object.entries(files)) {
  mkdirSync(join(out, name), { recursive: true });
  for (const f of list) {
    const src = join(nm, dir, f);
    if (!existsSync(src)) throw new Error(`missing ${src}`);
    cpSync(src, join(out, name, f));
  }
}
console.log('vendor: copied engine files to public/vendor');
