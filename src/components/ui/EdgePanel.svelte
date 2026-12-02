<script module>
  import { cubicOut, backOut } from 'svelte/easing';
  // The shell grows out of its edge like a drop: narrow and tall-cornered at first, then settling to its shape.
  export function grow(node, { edge = 'bottom', duration = 460 } = {}) {
    const axis = edge === 'bottom' || edge === 'top' ? 'Y' : 'X';
    const across = axis === 'Y' ? 'X' : 'Y';
    return {
      duration,
      css: (t) => {
        const e = backOut(t);
        const c = cubicOut(t);
        return `transform: scale${axis}(${Math.max(0, e)}) scale${across}(${0.55 + 0.45 * c}); opacity: ${Math.min(1, t * 3)};`;
      },
    };
  }
</script>

<script>
  // A panel that comes out of an edge of the window, joined to it by curved corners, instead of floating.
  import { fade, fly } from 'svelte/transition';
  let { edge = 'bottom', radius = 28, children, class: cls = '', style = '', onpointerenter, onpointerleave, label = '' } = $props();
  const fromEdge = { bottom: { y: 24 }, top: { y: -24 }, right: { x: 24 }, left: { x: -24 } };
</script>

<div class="ep {edge} {cls}" style="--r:{radius}px;{style}" {onpointerenter} {onpointerleave} role="dialog" aria-label={label}>
  <div class="shell" transition:grow={{ edge }}>
    <span class="fillet a"></span>
    <span class="fillet b"></span>
  </div>
  <div class="content" in:fly={{ ...fromEdge[edge], duration: 380, delay: 120, easing: cubicOut }} out:fade={{ duration: 120 }}>
    {@render children()}
  </div>
</div>

<style>
  .ep {
    --bgc: color-mix(in srgb, var(--chrome-solid, var(--bg)) 94%, transparent);
    position: fixed;
    z-index: 863;
  }
  .shell {
    position: absolute;
    inset: 0;
    background: var(--bgc);
    backdrop-filter: blur(26px) saturate(1.4);
    box-shadow: 0 -24px 70px -30px rgba(0, 0, 0, 0.75);
  }
  .content {
    position: relative;
  }
  /* The curved joins: a square beside each corner, filled except for a quarter circle. */
  .fillet {
    position: absolute;
    width: var(--r);
    height: var(--r);
    pointer-events: none;
  }
  .bottom {
    bottom: 0;
  }
  .bottom .shell {
    border-radius: var(--r) var(--r) 0 0;
    transform-origin: 50% 100%;
  }
  .bottom .a {
    left: calc(var(--r) * -1);
    bottom: 0;
    background: radial-gradient(circle at 0 0, transparent calc(var(--r) - 0.5px), var(--bgc) var(--r));
  }
  .bottom .b {
    right: calc(var(--r) * -1);
    bottom: 0;
    background: radial-gradient(circle at 100% 0, transparent calc(var(--r) - 0.5px), var(--bgc) var(--r));
  }
  .right {
    right: 0;
  }
  .right .shell {
    border-radius: var(--r) 0 0 var(--r);
    transform-origin: 100% 50%;
  }
  .right .a {
    right: 0;
    top: calc(var(--r) * -1);
    background: radial-gradient(circle at 0 0, transparent calc(var(--r) - 0.5px), var(--bgc) var(--r));
  }
  .right .b {
    right: 0;
    bottom: calc(var(--r) * -1);
    background: radial-gradient(circle at 0 100%, transparent calc(var(--r) - 0.5px), var(--bgc) var(--r));
  }
</style>
