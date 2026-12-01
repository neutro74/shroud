// Loaded by the service worker (from the app folder) and inside proxied pages (from {{dir}}/), so the
// app folder is worked out from wherever this file runs.
(() => {
  const base = self.document && document.currentScript
    ? new URL('../', document.currentScript.src).pathname
    : new URL('./', self.location.href).pathname;
  self.__uv$config = {
    prefix: base + '{{uvPrefix}}',
    encodeUrl: Ultraviolet.codec.xor.encode,
    decodeUrl: Ultraviolet.codec.xor.decode,
    handler: base + '{{uvHandler}}',
    client: base + '{{uvClient}}',
    bundle: base + '{{uvBundle}}',
    config: base + '{{uvConfig}}',
    sw: base + '{{uvSw}}',
  };
})();
