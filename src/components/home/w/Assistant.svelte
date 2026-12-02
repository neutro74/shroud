<script>
  // Assistant: ask here and the answer streams in right here (medium, large). It's the same conversation as the
  // Assistant app, so Open carries on there. Small opens the app.
  import { fade, fly } from 'svelte/transition';
  import { tick } from 'svelte';
  import { chat, send, stop, reset, library, loadLibrary, openChat } from '../../../lib/ai.svelte.js';
  import { markdown } from '../../../lib/markdown.js';
  import { openApp } from '../../../lib/shards.js';
  import { Sparkles, ArrowUp, MessageSquare, Square, Maximize2, SquarePen } from '@lucide/svelte';

  let { size } = $props();
  let text = $state('');
  let here = $state(false);
  let log = $state();
  $effect(() => {
    if (!library.loaded) loadLibrary();
  });
  const recent = $derived(library.chats.slice(0, size === 'l' ? 5 : 2));
  const last = $derived(chat.items.at(-1));
  const question = $derived(chat.items.findLast((x) => x.role === 'user')?.text ?? '');
  const answer = $derived(last?.role === 'assistant' ? last.parts.filter((p) => p.kind === 'text').map((p) => p.text).join('\n\n') : '');
  const step = $derived(last?.role === 'assistant' ? last.parts.findLast((p) => p.kind === 'step' && p.status === 'run')?.label : null);
  $effect(() => {
    answer;
    tick().then(() => log && (log.scrollTop = log.scrollHeight));
  });

  async function ask(e) {
    e.preventDefault();
    const q = text.trim();
    if (!q || chat.busy) return;
    text = '';
    if (!here) reset();
    here = true;
    send(q);
  }
  async function resume(c) {
    await openChat(c.id).catch(() => {});
    here = true;
  }
  const fresh = () => (stop(), reset(), (here = false));
</script>

{#if size === 's'}
  <button class="wg as s" onclick={() => (reset(), openApp('ai'))}>
    <span class="orb"><Sparkles size="1.5em" strokeWidth={1.6} /></span>
    <b>Ask anything</b>
    <span class="sub">{library.chats.length ? `${library.chats.length} chats` : 'Start a chat'}</span>
  </button>
{:else}
  <form class="wg as {size}" onsubmit={ask}>
    <div class="hd">
      <span><Sparkles size="1.05em" /> Assistant</span>
      {#if here && chat.items.length}
        <span class="acts" in:fade={{ duration: 150 }}>
          <button type="button" onclick={fresh} aria-label="New chat"><SquarePen size="1em" /></button>
          <button type="button" onclick={() => openApp('ai')} aria-label="Open in Assistant"><Maximize2 size="1em" /></button>
        </span>
      {/if}
    </div>
    {#if here && chat.items.length}
      <div class="conv list" bind:this={log} in:fade={{ duration: 200 }}>
        <p class="q">{question}</p>
        {#if answer}
          <div class="md">{@html markdown(answer)}</div>
        {:else if last?.error}
          <p class="err">{last.error}</p>
        {:else}
          <span class="dots"><i></i><i></i><i></i>{#if step}<em>{step}</em>{/if}</span>
        {/if}
      </div>
    {:else}
      {#if size === 'l'}<h3 in:fade>What can I help with?</h3>{/if}
      <div class="rec">
        {#each recent as c, i (c.id)}
          <button type="button" style:--i={i} onclick={() => resume(c)}><MessageSquare size="1em" /><span>{c.title}</span></button>
        {/each}
      </div>
    {/if}
    <div class="box">
      <input bind:value={text} placeholder={here && chat.items.length ? 'Reply' : 'Ask anything'} />
      {#if chat.busy && here}
        <button type="button" class="on" onclick={stop} aria-label="Stop"><Square size="0.8em" fill="currentColor" /></button>
      {:else}
        <button class:on={text.trim()} aria-label="Ask"><ArrowUp size="1.1em" /></button>
      {/if}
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
    justify-content: space-between;
    min-height: calc(var(--k) * 24px);
  }
  .hd > span:first-child {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: calc(var(--k) * 12px);
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--muted);
  }
  .acts {
    display: flex;
    gap: 2px;
  }
  .acts button {
    display: grid;
    place-items: center;
    width: calc(var(--k) * 26px);
    height: calc(var(--k) * 26px);
    border-radius: 50%;
    color: var(--muted);
  }
  .acts button:hover {
    color: var(--text);
    background: var(--hover);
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
  .conv {
    flex: 1;
    min-height: 0;
    margin: calc(var(--k) * 6px) calc(var(--k) * -4px) calc(var(--k) * 8px) 0;
    padding-right: calc(var(--k) * 6px);
    overflow-y: auto;
    overscroll-behavior: contain;
    user-select: text;
    -webkit-user-select: text;
    line-height: 1.5;
  }
  .q {
    margin: 0 0 calc(var(--k) * 6px);
    font-weight: 650;
  }
  .md :global(p),
  .md :global(ul),
  .md :global(ol),
  .md :global(pre) {
    margin: 0 0 6px;
  }
  .md :global(ul),
  .md :global(ol) {
    padding-left: 18px;
  }
  .md :global(code) {
    font-family: var(--mono);
    font-size: 0.92em;
    padding: 1px 4px;
    border-radius: 4px;
    background: var(--hover);
  }
  .md :global(pre) {
    padding: 8px;
    border-radius: 8px;
    background: var(--hover);
    overflow-x: auto;
  }
  .md :global(a) {
    color: inherit;
    text-decoration: underline;
  }
  .err {
    margin: 0;
    color: #ff8f8f;
  }
  .dots {
    display: flex;
    align-items: center;
    gap: 4px;
  }
  .dots i {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--muted);
    animation: blink 1s ease-in-out infinite;
  }
  .dots i:nth-child(2) {
    animation-delay: 0.15s;
  }
  .dots i:nth-child(3) {
    animation-delay: 0.3s;
  }
  .dots em {
    margin-left: 6px;
    font-style: normal;
    color: var(--muted);
  }
  @keyframes blink {
    50% {
      opacity: 0.25;
      transform: translateY(-2px);
    }
  }
  .box {
    display: flex;
    align-items: center;
    gap: 6px;
    flex: none;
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
    user-select: text;
    -webkit-user-select: text;
  }
  .box button {
    display: grid;
    place-items: center;
    width: calc(var(--k) * 30px);
    height: calc(var(--k) * 30px);
    border-radius: 50%;
    color: var(--faint);
    background: color-mix(in srgb, var(--text) 8%, transparent);
    transition:
      background var(--t-fast),
      color var(--t-fast);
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
