// Live iframes by tab id, so toolbar buttons and shortcuts can reach the page in the active tab.
import { session } from './state.svelte.js';

export const frames = new Map();

export function frameAction(action, id = session.activeId) {
  const f = frames.get(id);
  if (!f) return;
  const win = f.iframe.contentWindow;
  try {
    if (action === 'back') win.history.back();
    else if (action === 'forward') win.history.forward();
    else if (action === 'reload') f.reload();
    else if (action === 'stop') win.stop();
  } catch (e) {
    console.warn('shroud: frame action failed', e);
  }
}
