<script>
  import { fade, scale } from 'svelte/transition';

  let { onclose, width = 420, children, label = 'Dialog' } = $props();

  function onKey(e) {
    if (e.key === 'Escape') {
      e.stopPropagation();
      onclose?.();
    }
  }
</script>

<svelte:window onkeydown={onKey} />

<div class="scrim" transition:fade|global={{ duration: 180 }} onpointerdown={(e) => e.target === e.currentTarget && onclose?.()} role="presentation">
  <div class="modal" style:width="{width}px" role="dialog" aria-label={label} transition:scale|global={{ start: 0.95, duration: 220, opacity: 0 }}>
    {@render children()}
  </div>
</div>

<style>
  .scrim {
    position: fixed;
    inset: 0;
    z-index: 800;
    display: grid;
    place-items: center;
    background: rgba(0, 0, 0, 0.35);
    backdrop-filter: blur(3px);
  }
  .modal {
    max-width: calc(100vw - 32px);
    max-height: calc(100vh - 48px);
    overflow: auto;
    border-radius: calc(var(--radius) + 2px);
    background: var(--surface);
    border: 1px solid var(--line);
    box-shadow: var(--shadow);
  }
</style>
