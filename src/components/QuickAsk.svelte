<script>
  // The assistant inside the Shards menu: ask without leaving what you're doing. It's the same conversation as
  // the Assistant app, so "Open in Assistant" carries on where this leaves off.
  import { fly, fade, slide } from 'svelte/transition';
  import { cubicOut } from 'svelte/easing';
  import { tick } from 'svelte';
  import { chat, send, stop, reset, library, loadLibrary, openChat } from '../lib/ai.svelte.js';
  import { markdown } from '../lib/markdown.js';
  import { toast } from '../lib/state.svelte.js';
  import { tip } from '../lib/tooltip.js';
  import { ArrowUp, Square, ChevronLeft, Maximize2, MessageSquare, Copy, Check, X } from '@lucide/svelte';

  let { onback, onexpand } = $props();
  let text = $state('');
  let input = $state();
  let log = $state();
  const IDEAS = ['Set a timer for 10 minutes', 'What’s the weather today?', 'Help me study for a test', 'Give me a quick quiz on fractions'];

  $effect(() => {
    if (!library.loaded) loadLibrary();
    setTimeout(() => input?.focus({ preventScroll: true }), 260);
  });
  const recent = $derived(library.chats.slice(0, 3));
  const answerOf = (it) => it.parts.filter((p) => p.kind === 'text').map((p) => p.text).join('\n\n');
  const waiting = (it) => !it.done && !it.parts.some((p) => p.kind === 'text' && p.text);

  // Follow the answer as it streams, unless you've scrolled up to read.
  let stick = true;
  $effect(() => {
    chat.items.length;
    const last = chat.items[chat.items.length - 1];
    last?.parts?.reduce((n, p) => n + (p.text?.length ?? 0), 0);
    tick().then(() => stick && log && (log.scrollTop = log.scrollHeight));
  });
  const onScroll = () => (stick = log.scrollHeight - log.scrollTop - log.clientHeight < 40);

  function submit(q = text) {
    if (!q.trim() || chat.busy) return;
    text = '';
    stick = true;
    send(q);
  }
  function onKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
    if (e.key === 'Escape' && chat.busy) {
      e.stopPropagation();
      stop();
    }
  }
  // Back: from a conversation to the start (it stays in Recent), from the start to the Shards.
  function back() {
    if (chat.items.length) {
      stop();
      reset();
    } else onback();
  }
  async function resume(c) {
    await openChat(c.id).catch(() => {});
    input?.focus();
  }
</script>

<div class="qa">
  <div class="top">
    <button class="ib" onclick={back} use:tip={chat.items.length ? 'New chat' : 'Back to Shards'}><ChevronLeft size={17} strokeWidth={1.8} /></button>
    <span class="ttl">{chat.title || 'Assistant'}</span>
    <button class="ib" onclick={onexpand} use:tip={'Open in Assistant'}><Maximize2 size={15} strokeWidth={1.8} /></button>
  </div>

  {#if !chat.items.length}
    <div class="log home" in:fade={{ duration: 220, delay: 60 }}>
      <div class="empty">
        <h2>What can I help with?</h2>
        <div class="ideas">
          {#each IDEAS as q, i (q)}
            <button style:--i={i} onclick={() => submit(q)}>{q}</button>
          {/each}
        </div>
        {#if recent.length}
          <div class="rec">
            <span class="lbl">Recent</span>
            {#each recent as c (c.id)}
              <button onclick={() => resume(c)}><MessageSquare size={13} /><span>{c.title}</span></button>
            {/each}
          </div>
        {/if}
      </div>
    </div>
  {:else}
  <div class="log" bind:this={log} onscroll={onScroll} in:fade={{ duration: 220, delay: 60 }}>
    {#each chat.items as it, i (i)}
      {#if it.role === 'user'}
        <div class="u" in:fly={{ y: 6, duration: 240, easing: cubicOut }}>{it.text}</div>
      {:else}
        <div class="a" in:fade={{ duration: 180 }}>
          {#each it.parts as p, j (j)}
            {#if p.kind === 'step'}
              <div class="step {p.status}" in:slide={{ duration: 200 }}>
                {#if p.status === 'run'}<span class="spin"></span>{:else if p.status === 'ok'}<Check size={12} strokeWidth={2.4} />{:else}<X size={12} strokeWidth={2.4} />{/if}
                <span>{p.label}</span>
              </div>
            {:else if p.kind === 'text'}
              <div class="md">{@html markdown(p.text)}</div>
            {/if}
          {/each}
          {#if waiting(it)}<div class="dots" in:fade={{ duration: 150 }}><i></i><i></i><i></i></div>{/if}
          {#if it.error}<div class="err">{it.error}</div>{/if}
          {#if it.done && answerOf(it)}
            <button class="copy" use:tip={'Copy answer'} onclick={() => navigator.clipboard.writeText(answerOf(it)).then(() => toast('Copied', { icon: 'check' }))} in:fade><Copy size={12} strokeWidth={1.9} /></button>
          {/if}
        </div>
      {/if}
    {/each}
  </div>
  {/if}

  <form class="box" onsubmit={(e) => (e.preventDefault(), submit())}>
    <input bind:this={input} bind:value={text} onkeydown={onKey} placeholder={chat.items.length ? 'Reply' : 'Ask anything'} />
    {#if chat.busy}
      <button type="button" class="go on" onclick={stop} use:tip={'Stop'}><Square size={12} fill="currentColor" /></button>
    {:else}
      <button class="go" class:on={text.trim()} aria-label="Ask"><ArrowUp size={16} strokeWidth={2} /></button>
    {/if}
  </form>
</div>

<style>
  .qa {
    display: flex;
    flex-direction: column;
    height: min(390px, 54vh);
  }
  .top {
    display: flex;
    align-items: center;
    gap: 2px;
    padding-bottom: 6px;
  }
  .ttl {
    flex: 1;
    min-width: 0;
    padding-left: 4px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 14px;
    font-weight: 600;
  }
  .ib {
    display: grid;
    place-items: center;
    width: 34px;
    height: 34px;
    border-radius: 50%;
    color: var(--muted);
    transition:
      background var(--t-fast),
      color var(--t-fast);
  }
  .ib:hover {
    background: var(--hover);
    color: var(--text);
  }
  .log {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 4px 6px 10px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    font-size: 14px;
    line-height: 1.55;
    overscroll-behavior: contain;
    mask-image: linear-gradient(to bottom, transparent, #000 10px);
  }
  .home {
    justify-content: flex-end;
  }
  h2 {
    margin: 0 0 4px 2px;
    font-size: 22px;
    font-weight: 650;
    letter-spacing: -0.02em;
  }
  .empty {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  .ideas {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6px;
  }
  .ideas button {
    padding: 11px 13px;
    border-radius: 14px;
    text-align: left;
    font-size: 13px;
    color: var(--muted);
    background: color-mix(in srgb, var(--text) 5%, transparent);
    animation: up 380ms var(--ease) both;
    animation-delay: calc(80ms + var(--i) * 35ms);
    transition:
      background var(--t-fast),
      color var(--t-fast);
  }
  .ideas button:hover {
    background: color-mix(in srgb, var(--text) 9%, transparent);
    color: var(--text);
  }
  @keyframes up {
    from {
      opacity: 0;
      transform: translateY(8px);
    }
  }
  .rec {
    display: flex;
    flex-direction: column;
  }
  .lbl {
    padding: 0 8px 4px;
    font-size: 11.5px;
    font-weight: 600;
    color: var(--faint);
  }
  .rec button {
    display: flex;
    align-items: center;
    gap: 9px;
    padding: 7px 8px;
    border-radius: 10px;
    font-size: 13px;
    color: var(--muted);
    text-align: left;
  }
  .rec button span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .rec button:hover {
    background: var(--hover);
    color: var(--text);
  }
  .u {
    align-self: flex-end;
    max-width: 85%;
    padding: 8px 13px;
    border-radius: 16px 16px 4px 16px;
    background: color-mix(in srgb, var(--text) 9%, transparent);
    white-space: pre-wrap;
    word-break: break-word;
  }
  .a {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .step {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 12.5px;
    color: var(--muted);
  }
  .step.err {
    color: #ff8f8f;
  }
  .spin {
    width: 11px;
    height: 11px;
    border-radius: 50%;
    border: 1.6px solid var(--faint);
    border-top-color: var(--text);
    animation: spin 700ms linear infinite;
  }
  @keyframes spin {
    to {
      transform: rotate(1turn);
    }
  }
  .dots {
    display: flex;
    gap: 4px;
    padding: 6px 0;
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
  @keyframes blink {
    50% {
      opacity: 0.25;
      transform: translateY(-2px);
    }
  }
  .err {
    font-size: 13px;
    color: #ff8f8f;
  }
  .copy {
    align-self: flex-start;
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    border-radius: 8px;
    color: var(--faint);
  }
  .copy:hover {
    background: var(--hover);
    color: var(--text);
  }
  .md {
    min-width: 0;
    word-break: break-word;
  }
  .md :global(p),
  .md :global(ul),
  .md :global(ol),
  .md :global(pre),
  .md :global(blockquote) {
    margin: 0 0 8px;
  }
  .md :global(:last-child) {
    margin-bottom: 0;
  }
  .md :global(ul),
  .md :global(ol) {
    padding-left: 20px;
  }
  .md :global(a) {
    color: var(--text);
    text-decoration: underline;
    text-decoration-color: var(--faint);
    text-underline-offset: 2px;
  }
  .md :global(code) {
    font-family: var(--mono);
    font-size: 12px;
    padding: 1px 5px;
    border-radius: 5px;
    background: var(--hover);
  }
  .md :global(pre) {
    padding: 10px 12px;
    border-radius: 10px;
    background: var(--hover);
    overflow-x: auto;
  }
  .md :global(pre code) {
    padding: 0;
    background: none;
  }
  .md :global(table) {
    border-collapse: collapse;
    font-size: 12.5px;
  }
  .md :global(th),
  .md :global(td) {
    padding: 4px 8px;
    border-bottom: 1px solid var(--line);
    text-align: left;
  }
  .box {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-top: 6px;
    padding: 5px 5px 5px 16px;
    border-radius: 99px;
    background: color-mix(in srgb, var(--text) 6%, transparent);
    transition: box-shadow var(--t);
  }
  .box:focus-within {
    box-shadow: 0 0 0 1px color-mix(in srgb, var(--text) 16%, transparent);
  }
  .box input {
    flex: 1;
    min-width: 0;
    height: 34px;
    border: 0;
    outline: none;
    background: none;
    color: var(--text);
    font: 14px var(--font);
  }
  .go {
    display: grid;
    place-items: center;
    width: 34px;
    height: 34px;
    border-radius: 50%;
    color: var(--faint);
    background: color-mix(in srgb, var(--text) 6%, transparent);
    transition:
      background var(--t-fast),
      color var(--t-fast),
      transform 220ms var(--spring);
  }
  .go.on {
    background: var(--text);
    color: var(--bg);
  }
  .go:active {
    transform: scale(0.9);
  }
</style>
