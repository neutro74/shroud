<script>
  // A message from the admin, shown to everyone until they close it.
  import { fly } from 'svelte/transition';
  import { cubicOut } from 'svelte/easing';
  import { account } from '../lib/account.svelte.js';
  import { Megaphone, X } from '@lucide/svelte';

  let closed = $state(Number(localStorage.getItem('shroud:announcement-closed') || 0));
  const a = $derived(account.announcement);
  const show = $derived(a && a.id !== closed);

  function close() {
    closed = a.id;
    localStorage.setItem('shroud:announcement-closed', String(a.id));
  }
</script>

{#if show}
  <div class="ann {a.tone}" role="status" transition:fly={{ y: -16, duration: 380, easing: cubicOut }}>
    <Megaphone size={14} strokeWidth={1.9} />
    <span>{a.text}</span>
    <button onclick={close} aria-label="Close"><X size={13} strokeWidth={2} /></button>
  </div>
{/if}

<style>
  .ann {
    position: absolute;
    z-index: 20;
    top: 10px;
    left: 50%;
    translate: -50% 0;
    max-width: min(640px, calc(100% - 40px));
    display: flex;
    align-items: center;
    gap: 9px;
    padding: 7px 7px 7px 13px;
    border-radius: 12px;
    background: color-mix(in srgb, var(--surface) 92%, transparent);
    border: 1px solid var(--line);
    box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.5);
    backdrop-filter: blur(12px);
    font-size: 12.5px;
  }
  .ann.warn {
    border-color: color-mix(in srgb, var(--text) 30%, var(--line));
  }
  .ann.warn :global(svg:first-child) {
    color: var(--text);
  }
  .ann.good :global(svg:first-child) {
    color: var(--text);
  }
  span {
    flex: 1;
  }
  button {
    display: grid;
    place-items: center;
    width: 24px;
    height: 24px;
    border-radius: 7px;
    color: var(--faint);
  }
  button:hover {
    background: var(--hover);
    color: var(--text);
  }
</style>
