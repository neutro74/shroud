import { ui } from './state.svelte.js';

// items: { label, icon?, action?, danger?, hint?, checked? } | { sep: true } | { heading }
export function openMenu(e, items, opts = {}) {
  e.preventDefault?.();
  e.stopPropagation?.();
  let x = e.clientX;
  let y = e.clientY;
  if (opts.anchor) {
    const r = opts.anchor.getBoundingClientRect();
    x = opts.align === 'right' ? r.right : r.left;
    y = opts.above ? r.top : r.bottom + 6;
  }
  ui.menu = { x, y, items, align: opts.align ?? 'left', above: !!opts.above, key: Math.random() };
}
