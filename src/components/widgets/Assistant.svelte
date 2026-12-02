<script>
  // Ask: a question box straight into the Assistant, and the chats you had last.
  import { send, library, loadLibrary, openChat, reset } from '../../lib/ai.svelte.js';
  import { openApp } from '../../lib/shards.js';
  import { Sparkles, ArrowUp, MessageSquare } from '@lucide/svelte';

  let { size } = $props();
  let text = $state('');
  $effect(() => {
    if (!library.loaded) loadLibrary();
  });
  const recent = $derived(library.chats.slice(0, size === 'l' ? 5 : 2));
  function ask(e) {
    e.preventDefault();
    if (!text.trim()) return;
    const q = text;
    text = '';
    reset();
    openApp('ai');
    send(q);
  }
  function resume(c) {
    openChat(c.id).catch(() => {});
    openApp('ai');
  }
</script>

<form class="aw" onsubmit={ask}>
  <div class="head"><Sparkles size={15} strokeWidth={1.7} /> Ask</div>
  {#if recent.length && size !== 's'}
    <div class="rec">
      {#each recent as c (c.id)}
        <button type="button" onclick={() => resume(c)}><MessageSquare size={13} /><span>{c.title}</span></button>
      {/each}
    </div>
  {/if}
  <div class="box">
    <input bind:value={text} placeholder="Ask anything" />
    <button class:on={text.trim()} aria-label="Ask"><ArrowUp size={15} /></button>
  </div>
</form>

<style>
  .aw {
    display: flex;
    flex-direction: column;
    gap: 8px;
    height: 100%;
  }
  .head {
    display: flex;
    align-items: center;
    gap: 7px;
    color: var(--muted);
    font-size: 12.5px;
    font-weight: 600;
  }
  .rec {
    display: flex;
    flex-direction: column;
    margin: 0 -8px;
  }
  .rec button {
    display: flex;
    align-items: center;
    gap: 9px;
    height: 30px;
    padding: 0 8px;
    border-radius: 9px;
    color: var(--muted);
    font-size: 13px;
    text-align: left;
    transition:
      background var(--t),
      color var(--t);
  }
  .rec button:hover {
    background: var(--hover);
    color: var(--text);
  }
  .rec span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .box {
    margin-top: auto;
    display: flex;
    align-items: center;
    gap: 6px;
    height: 44px;
    padding: 0 6px 0 14px;
    border-radius: 14px;
    background: color-mix(in srgb, var(--text) 6%, transparent);
    transition: box-shadow var(--t);
  }
  .box:focus-within {
    box-shadow: 0 0 0 1px color-mix(in srgb, var(--text) 18%, transparent);
  }
  input {
    flex: 1;
    min-width: 0;
    background: none;
    border: 0;
    outline: none;
    color: var(--text);
    font-size: 14px;
  }
  .box button {
    display: grid;
    place-items: center;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    color: var(--faint);
    transition:
      background var(--t),
      color var(--t);
  }
  .box button.on {
    background: var(--text);
    color: var(--bg);
  }
</style>
