// Loaded by the service worker and inside proxied pages; every path is built from this file's own folder.
(() => {
  const here = (self.document && document.currentScript && document.currentScript.src) || self.location.href;
  const base = new URL('./', here).pathname;
  self.__uv$config = {
    prefix: base + '~/uv/',
    encodeUrl: Ultraviolet.codec.xor.encode,
    decodeUrl: Ultraviolet.codec.xor.decode,
    handler: base + 'vendor/uv/uv.handler.js',
    client: base + 'vendor/uv/uv.client.js',
    bundle: base + 'vendor/uv/uv.bundle.js',
    config: base + 'uv.config.js',
    sw: base + 'vendor/uv/uv.sw.js',
  };
})();
