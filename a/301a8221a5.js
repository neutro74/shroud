// Loaded by the service worker (from the app folder) and inside proxied pages (from a/), so the
// app folder is worked out from wherever this file runs.
(() => {
  const base = self.document && document.currentScript
    ? new URL('../', document.currentScript.src).pathname
    : new URL('./', self.location.href).pathname;
  self.__uv$config = {
    prefix: base + '~/p/',
    encodeUrl: Ultraviolet.codec.xor.encode,
    decodeUrl: Ultraviolet.codec.xor.decode,
    handler: base + 'a/cf2c1f15dd.js',
    client: base + 'a/9dcde7d796.js',
    bundle: base + 'a/24c817c4fe.js',
    config: base + 'a/301a8221a5.js',
    sw: base + 'a/bdaf47b5db.js',
  };
})();
