// Moves shared items between two layouts of the same thing (the full tab list and the slim icon strip).
// Every [data-morph="key"] in the layer being shown starts where its twin sat in the layer being hidden
// and glides home, so tabs, pins and buttons travel instead of fading. Items marked data-morph-mode="scale"
// change size with a transform; the rest animate their box so icons inside keep their size. The hidden
// layer fades out, with its [data-icon] parts gone at once so nothing shows twice.
const EASE = 'cubic-bezier(0.32, 0.72, 0, 1)';

function snapshot(layer) {
  const m = new Map();
  for (const el of layer.querySelectorAll('[data-morph]')) {
    const r = el.getBoundingClientRect();
    if (r.width || r.height) m.set(el.dataset.morph, { el, r });
  }
  return m;
}

// Measure now, while both layers are at rest; call the returned function once the switch is in the DOM.
export function prepareMorph(fromLayer, toLayer, ms = 440) {
  if (!fromLayer || !toLayer || matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  const from = snapshot(fromLayer);
  const to = snapshot(toLayer);
  return () => {
    for (const [key, t] of to) {
      const f = from.get(key);
      if (!f) {
        t.el.animate([{ opacity: 0, transform: 'scale(0.6)' }, { opacity: 1, transform: 'none' }], { duration: 300, delay: 160, easing: EASE, fill: 'backwards' });
        continue;
      }
      const icons = f.el.querySelectorAll('[data-icon]');
      for (const el of icons.length ? icons : [f.el]) el.animate([{ opacity: 0 }, { opacity: 0 }], { duration: ms });
      if (t.el.dataset.morphMode === 'scale') {
        const dx = f.r.left + f.r.width / 2 - (t.r.left + t.r.width / 2);
        const dy = f.r.top + f.r.height / 2 - (t.r.top + t.r.height / 2);
        const sx = t.r.width ? f.r.width / t.r.width : 1;
        const sy = t.r.height ? f.r.height / t.r.height : 1;
        t.el.animate([{ transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})` }, { transform: 'none' }], { duration: ms, easing: EASE });
      } else {
        t.el.animate(
          [
            { transform: `translate(${f.r.left - t.r.left}px, ${f.r.top - t.r.top}px)`, width: `${f.r.width}px`, height: `${f.r.height}px`, overflow: 'hidden' },
            { transform: 'none', width: `${t.r.width}px`, height: `${t.r.height}px`, overflow: 'hidden' },
          ],
          { duration: ms, easing: EASE },
        );
      }
    }
    for (const el of toLayer.querySelectorAll('[data-fade]')) {
      el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 240, delay: ms * 0.45, easing: 'ease', fill: 'backwards' });
    }
  };
}
