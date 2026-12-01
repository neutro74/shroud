<script>
  import { fly } from 'svelte/transition';
  import { flip } from 'svelte/animate';
  import { ui, dismissToast } from '../../lib/state.svelte.js';
  import { Pin, Bookmark, Link, Ghost, Zap, TriangleAlert, Trash2, Check, AlarmClock } from '@lucide/svelte';

  const ICONS = { pin: Pin, bookmark: Bookmark, link: Link, cloak: Ghost, engine: Zap, alert: TriangleAlert, trash: Trash2, timer: AlarmClock };
</script>

<div class="toasts">
  {#each ui.toasts as t (t.id)}
    {@const I = ICONS[t.icon] ?? Check}
    <div class="toast" animate:flip={{ duration: 260 }} in:fly={{ y: 16, duration: 300 }} out:fly={{ y: 8, duration: 200 }} role="status">
      <I size={15} strokeWidth={1.9} />
      <span>{t.text}</span>
      {#if t.action}
        <button onclick={() => { t.action.run(); dismissToast(t.id); }}>{t.action.label}</button>
      {/if}
    </div>
  {/each}
</div>

<style>
  .toasts {
    position: fixed;
    left: 50%;
    bottom: 18px;
    translate: -50% 0;
    z-index: 950;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    pointer-events: none;
  }
  .toast {
    pointer-events: auto;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 9px 16px 9px 13px;
    border-radius: 22px;
    background: var(--raised);
    border: 1px solid var(--line);
    box-shadow: var(--shadow);
    font-size: 13px;
    max-width: min(520px, 90vw);
  }
  .toast :global(svg) {
    color: var(--accent);
    flex: none;
  }
  button {
    margin-left: 6px;
    color: var(--accent);
    font-weight: 600;
  }
</style>
