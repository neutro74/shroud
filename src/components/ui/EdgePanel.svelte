<script module>
  import { cubicOut, cubicIn } from 'svelte/easing';
  // Slides straight out of its edge, and back into it.
  export function edgeSlide(node, { edge = 'bottom', duration = 380, out = false } = {}) {
    const axis = edge === 'bottom' || edge === 'top' ? 'Y' : 'X';
    const sign = edge === 'bottom' || edge === 'right' ? 1 : -1;
    return {
      duration: out ? 260 : duration,
      easing: out ? cubicIn : cubicOut,
      css: (t, u) => `transform: translate${axis}(${sign * u * 100}%)`,
    };
  }
</script>

<script>
  // A panel that comes out of an edge of the window, joined to it by curved corners, instead of floating.
  let { edge = 'bottom', radius = 28, children, class: cls = '', style = '', onpointerenter, onpointerleave, label = '' } = $props();
</script>

<div class="ep {edge} {cls}" style="--r:{radius}px;{style}" {onpointerenter} {onpointerleave} role="dialog" aria-label={label} in:edgeSlide|global={{ edge }} out:edgeSlide|global={{ edge, out: true }}>
  <div class="shell">
    <span class="fillet a"></span>
    <span class="fillet b"></span>
  </div>
  <div class="content">
    {@render children()}
  </div>
</div>

<style>
  .ep {
    --bgc: color-mix(in srgb, var(--chrome-solid, var(--bg)) 96%, transparent);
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
