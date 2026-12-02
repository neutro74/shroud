<script>
  // One block on Home: a widget, or a stack of them. Scroll or drag up and down on a stack to go through it; dots on
  // its edge show where you are.
  import { cubicOut } from 'svelte/easing';
  import { COMP } from './widgets.js';

  let { block, edit = false } = $props();
  const n = $derived(block.stack.length);
  const at = $derived(Math.min(block.at ?? 0, n - 1));
  const kind = $derived(block.stack[at]);
  const W = $derived(COMP[kind]);
  let dir = $state(1);

  let lock = 0;
  function step(d) {
    if (n < 2 || Date.now() < lock) return;
    lock = Date.now() + 420;
    dir = d;
    block.at = (at + d + n) % n;
  }
  function wheel(e) {
    if (n < 2 || edit || Math.abs(e.deltaY) < 8) return;
    // A list inside the widget that can still scroll gets the wheel first.
    const sc = e.target.closest?.('.list');
    if (sc && sc.scrollHeight > sc.clientHeight + 2 && ((e.deltaY > 0 && sc.scrollTop + sc.clientHeight < sc.scrollHeight - 1) || (e.deltaY < 0 && sc.scrollTop > 0))) return;
    e.preventDefault();
    step(e.deltaY > 0 ? 1 : -1);
  }
  let startY = null;
  const down = (e) => n > 1 && !edit && e.pointerType !== 'mouse' && (startY = e.clientY);
  function move(e) {
    if (startY == null) return;
    const dy = e.clientY - startY;
    if (Math.abs(dy) > 36) {
      step(dy < 0 ? 1 : -1);
      startY = null;
    }
  }
  const slide = (node, { out = false } = {}) => ({
    duration: 460,
    easing: cubicOut,
    css: (t, u) => `transform: translateY(${(out ? -dir : dir) * u * 34}%) scale(${0.94 + 0.06 * t}); opacity: ${t}`,
  });
</script>

<div class="blk" onwheel={wheel} onpointerdown={down} onpointermove={move} onpointerup={() => (startY = null)} role="group">
  {#key block.stack[at] + ':' + at}
    <div class="slot" in:slide out:slide={{ out: true }}>
      {#if W}<W size={block.size} {block} />{/if}
    </div>
  {/key}
  {#if n > 1}
    <div class="dots">{#each block.stack as _, i (i)}<i class:on={i === at}></i>{/each}</div>
  {/if}
</div>

<style>
  .blk {
    position: absolute;
    inset: 0;
    overflow: hidden;
    border-radius: inherit;
  }
  .slot {
    position: absolute;
    inset: 0;
  }
  .slot :global(.wg) {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    padding: calc(var(--k) * 15px);
    color: var(--text);
    font-family: var(--font);
    line-height: 1.3;
    text-align: left;
  }
  /* Lists in widgets that scroll get a small, quiet scrollbar. */
  @supports not selector(::-webkit-scrollbar) {
    .slot :global(.wg *) {
      scrollbar-width: thin;
      scrollbar-color: color-mix(in srgb, var(--text) 22%, transparent) transparent;
    }
  }
  .slot :global(.wg *::-webkit-scrollbar) {
    width: 4px;
    height: 4px;
  }
  .slot :global(.wg *::-webkit-scrollbar-thumb) {
    border-radius: 99px;
    background: color-mix(in srgb, var(--text) 22%, transparent);
  }
  .slot :global(.wg *::-webkit-scrollbar-track) {
    background: transparent;
  }
  .dots {
    position: absolute;
    top: 50%;
    right: calc(var(--k) * 5px);
    translate: 0 -50%;
    display: flex;
    flex-direction: column;
    gap: 4px;
    pointer-events: none;
  }
  .dots i {
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: color-mix(in srgb, var(--text) 30%, transparent);
    transition:
      height 300ms var(--spring),
      background 200ms;
  }
  .dots i.on {
    height: 12px;
    border-radius: 99px;
    background: var(--text);
  }
</style>
