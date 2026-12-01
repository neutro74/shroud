// Bridges the Chrome DevTools frontend (an iframe in Shroud's UI) to chobitsu, a DevTools-protocol engine
// that runs inside the proxied page of the active tab. Both frames share Shroud's origin, so messages go
// through postMessage on one side and direct calls on the other.
import { asset } from './engines.js';
import { ASSETS } from './assets.gen.js';

let chobitsuSource;
async function source() {
  chobitsuSource ??= fetch(asset(ASSETS.chobitsu)).then((r) => {
    if (!r.ok) throw new Error('DevTools engine missing');
    return r.text();
  });
  return chobitsuSource;
}

export function frontendUrl() {
  return asset(ASSETS.devtools) + '#?embedded=' + encodeURIComponent(location.origin);
}

// Puts chobitsu into the page's own window (once per document) and returns it.
export async function engineFor(win) {
  if (win.__shroudChobitsu) return win.__shroudChobitsu;
  const code = await source();
  // Indirect eval in the page's realm, so the engine sees the page's DOM, console and network.
  win.eval(code + '\n;window.__shroudChobitsu = window.chobitsu; try { delete window.chobitsu } catch {}');
  return win.__shroudChobitsu;
}

export class Bridge {
  constructor(frontend) {
    this.frontend = frontend;
    this.engine = null;
    this.onMessage = (e) => {
      if (e.source !== this.frontend.contentWindow || typeof e.data !== 'string') return;
      this.engine?.sendRawMessage(this.rewrite(e.data));
    };
    window.addEventListener('message', this.onMessage);
  }

  // Console input goes through the engine's own script rewriting, so `location`, `document.cookie` and
  // friends answer as the real site would, the same as the page's own scripts.
  rewrite(raw) {
    if (!raw.includes('"Runtime.evaluate"')) return raw;
    try {
      const msg = JSON.parse(raw);
      const expr = msg.params?.expression;
      const win = this.win;
      if (msg.method !== 'Runtime.evaluate' || typeof expr !== 'string' || !win) return raw;
      const rewriter = win.$scramjet$rewrite ?? (win.__uv?.rewriteJS ? (c) => win.__uv.rewriteJS(c) : null);
      if (!rewriter) return raw;
      msg.params.expression = rewriter(expr);
      return JSON.stringify(msg);
    } catch {
      return raw;
    }
  }

  async connect(win) {
    this.win = win;
    const engine = await engineFor(win);
    if (this.engine && this.engine !== engine) this.engine.setOnMessage(() => {});
    this.engine = engine;
    // Replies to Shroud's own requests (id "shroud-…") stay here; everything else goes to the frontend.
    engine.setOnMessage((msg) => !msg.includes('"id":"shroud-') && this.frontend.contentWindow?.postMessage(msg, location.origin));
  }

  // Clears the element highlight DevTools leaves on the page when it is hidden.
  hideHighlight() {
    try {
      this.engine?.sendRawMessage(JSON.stringify({ id: 'shroud-' + Date.now(), method: 'Overlay.hideHighlight' }));
      this.engine?.sendRawMessage(JSON.stringify({ id: 'shroud-i' + Date.now(), method: 'Overlay.setInspectMode', params: { mode: 'none', highlightConfig: {} } }));
    } catch {}
  }

  destroy() {
    window.removeEventListener('message', this.onMessage);
    this.engine?.setOnMessage(() => {});
    this.engine = null;
  }
}
