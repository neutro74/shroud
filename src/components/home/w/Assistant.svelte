<script>
  // Assistant: a question box straight into a new chat (medium, large), with the chats you had last; small is a
  // button that opens the assistant.
  import { send, library, loadLibrary, openChat, reset } from '../../../lib/ai.svelte.js';
  import { openApp } from '../../../lib/shards.js';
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
  const resume = (c) => (openChat(c.id).catch(() => {}), openApp('ai'));
</script>

{#if size === 's'}
  <button class="wg as s" onclick={() => (reset(), openApp('ai'))}>
    <span class="orb"><Sparkles size="1.5em" strokeWidth={1.6} /></span>
    <b>Ask anything</b>
    <span class="sub">{library.chats.length ? `${library.chats.length} chats` : 'Start a chat'}</span>
  </button>
{:else}
  <form class="wg as {size}" onsubmit={ask}>
    <span class="hd"><Sparkles size="1.05em" /> Assistant</span>
    {#if size === 'l'}<h3>What can I help with?</h3>{/if}
    <div class="rec">
      {#each recent as c, i (c.id)}
        <button type="button" style:--i={i} onclick={() => resume(c)}><MessageSquare size="1em" /><span>{c.title}</span></button>
      {/each}
    </div>
    <div class="box">
      <input bind:value={text} placeholder="Ask anything" />
      <button class:on={text.trim()} aria-label="Ask"><ArrowUp size="1.1em" /></button>
    </div>
  </form>
{/if}

<style>
  .as {
    font-size: calc(var(--k) * 13px);
    text-align: left;
  }
  .s {
    justify-content: flex-end;
    background: radial-gradient(120% 90% at 20% 0%, color-mix(in srgb, var(--text) 14%, transparent), transparent 70%);
  }
  .orb {
    display: grid;
    place-items: center;
    width: calc(var(--k) * 48px);
    height: calc(var(--k) * 48px);
    margin-bottom: auto;
    border-radius: 50%;
    background: var(--text);
    color: var(--bg);
    transition: transform 400ms var(--spring);
  }
  .s:hover .orb {
    transform: rotate(-12deg) scale(1.06);
  }
  .s b {
    font-size: calc(var(--k) * 15px);
    font-weight: 650;
  }
  .sub {
    color: var(--muted);
  }
  .hd {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: calc(var(--k) * 12px);
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--muted);
  }
  h3 {
    margin: calc(var(--k) * 14px) 0 0;
    font-size: calc(var(--k) * 22px);
    font-weight: 700;
    letter-spacing: -0.02em;
  }
  .rec {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    gap: 2px;
    min-height: 0;
    padding: calc(var(--k) * 6px) 0;
  }
  .rec button {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: calc(var(--k) * 5px) calc(var(--k) * 6px);
    margin: 0 calc(var(--k) * -6px);
    border-radius: calc(var(--k) * 8px);
    color: var(--muted);
    text-align: left;
    animation: rise 420ms var(--ease) both;
    animation-delay: calc(var(--i) * 40ms);
  }
  .rec button:hover {
    color: var(--text);
    background: var(--hover);
  }
  .rec span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .box {
    display: flex;
    align-items: center;
    gap: 6px;
    height: calc(var(--k) * 40px);
    padding: 0 calc(var(--k) * 5px) 0 calc(var(--k) * 14px);
    border-radius: 99px;
    background: color-mix(in srgb, var(--text) 9%, transparent);
  }
  .box:focus-within {
    box-shadow: 0 0 0 1px color-mix(in srgb, var(--text) 22%, transparent);
  }
  .box input {
    flex: 1;
    min-width: 0;
    border: 0;
    outline: none;
    background: none;
    color: var(--text);
    font: inherit;
  }
  .box button {
    display: grid;
    place-items: center;
    width: calc(var(--k) * 30px);
    height: calc(var(--k) * 30px);
    border-radius: 50%;
    color: var(--faint);
    background: color-mix(in srgb, var(--text) 8%, transparent);
    transition: background var(--t-fast), color var(--t-fast);
  }
  .box button.on {
    background: var(--text);
    color: var(--bg);
  }
  @keyframes rise {
    from {
      opacity: 0;
      transform: translateY(5px);
    }
  }
</style>
