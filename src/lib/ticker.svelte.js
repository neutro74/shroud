// One clock for Home's animated widgets: every animation frame while Home is showing, once a second otherwise.
import { ui } from './state.svelte.js';

export const tick = $state({ t: Date.now() });
let raf = 0;
function loop() {
  tick.t = Date.now();
  raf = ui.space === 'home' && document.visibilityState === 'visible' ? requestAnimationFrame(loop) : (setTimeout(loop, 1000), 0);
}
loop();
