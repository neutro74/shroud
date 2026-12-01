<script>
  import { tip } from '../../lib/tooltip.js';
  import { ui } from '../../lib/state.svelte.js';
  import { X } from '@lucide/svelte';

  // One header for every drawer panel, so switching panels keeps the same frame.
  let { title, icon: Icon = null, keys = '', children } = $props();
</script>

<header class="dh">
  {#if Icon}<span class="i"><Icon size={15} strokeWidth={1.9} /></span>{/if}
  <h2>{title}</h2>
  <div class="acts">
    {@render children?.()}
    <button class="icon-btn" use:tip={{ label: 'Close', keys }} onclick={() => (ui.drawer = null)}><X size={16} strokeWidth={1.8} /></button>
  </div>
</header>

<style>
  .dh {
    display: flex;
    align-items: center;
    gap: 9px;
    height: 52px;
    padding: 0 10px 0 16px;
    flex: none;
  }
  .i {
    display: grid;
    color: var(--muted);
  }
  h2 {
    flex: 1;
    margin: 0;
    font-size: 15px;
    font-weight: 650;
    letter-spacing: -0.01em;
  }
  .acts {
    display: flex;
    align-items: center;
    gap: 2px;
  }
</style>
