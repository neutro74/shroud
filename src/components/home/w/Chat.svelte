<script>
  // Chat: how many unread and from whom (small), the conversations with their newest message (medium, large), and
  // who's around when you're caught up.
  import { chat, channelOf, dmPeer, userOf, go as goChannel, loadMessages } from '../../../lib/chat.svelte.js';
  import { go } from '../../../lib/shards.js';
  import { account } from '../../../lib/account.svelte.js';
  import Avatar from '../../profile/Avatar.svelte';
  import { MessagesSquare, Hash, Check } from '@lucide/svelte';

  let { size } = $props();
  const items = $derived(
    Object.entries(chat.unread)
      .map(([id, u]) => ({ id, u, c: channelOf(id), m: chat.latest[id] ?? chat.messages[id]?.items?.at(-1) }))
      .filter((x) => x.c)
      .sort((a, b) => (b.u.mention ? 1 : 0) - (a.u.mention ? 1 : 0) || (b.m?.id ?? 0) - (a.m?.id ?? 0)),
  );
  const total = $derived(items.reduce((n, x) => n + x.u.n, 0));
  const online = $derived(Object.values(chat.users).filter((u) => u.id !== account.user?.id && u.status && u.status !== 'offline'));
  const max = $derived(size === 'l' ? 6 : 3);
  $effect(() => {
    for (const x of items.slice(0, max)) if (!x.m && !chat.messages[x.id]) loadMessages(x.id).catch(() => {});
  });
  const open = (id) => (goChannel(id), go('chat'));
  const who = (x) => (x.c.kind === 'dm' ? dmPeer(x.c) : x.m ? userOf(x.m.author) : null);
  const line = (x) => (x.m ? (x.c.kind === 'dm' ? '' : (userOf(x.m.author)?.display ?? '') + ': ') + (x.m.body?.replace(/\[sticker:[^\]]+\]/, 'Sticker') || 'Sent a file') : `${x.u.n} new`);
</script>

<div class="wg ch {size}">
  <button class="hd" onclick={() => go('chat')}><MessagesSquare size="1.05em" /> Chat</button>
  {#if size === 's'}
    {#if items.length}
      {@const p = who(items[0])}
      <button class="big" onclick={() => open(items[0].id)}>
        <span class="n">{total}</span>
        <span class="sub">unread</span>
        <span class="from">{#if p}<Avatar user={p} size={22} decoration={false} />{/if}<b>{items[0].c.kind === 'dm' ? p?.display : '#' + items[0].c.name}</b></span>
      </button>
    {:else}
      <div class="calm"><span class="ok"><Check size="1em" /></span><b>All caught up</b><span>{online.length} online</span></div>
    {/if}
  {:else if items.length}
    <div class="list">
      {#each items.slice(0, max) as x, i (x.id)}
        {@const p = who(x)}
        <button class="it" style:--i={i} onclick={() => open(x.id)}>
          {#if p}<Avatar user={p} size={34} decoration={false} />{:else}<span class="hash"><Hash size="1.1em" /></span>{/if}
          <span class="tx">
            <span class="t1"><b>{x.c.kind === 'dm' ? p?.display : '#' + x.c.name}</b>{#if x.u.mention}<i>@</i>{/if}</span>
            <span class="t2">{line(x)}</span>
          </span>
          <em>{x.u.n}</em>
        </button>
      {/each}
    </div>
  {:else}
    <div class="calm row">
      <span class="ok"><Check size="1em" /></span>
      <div><b>All caught up</b><span>{online.length ? `${online.length} online now` : 'Nobody else is around'}</span></div>
    </div>
    {#if online.length}
      <div class="faces">{#each online.slice(0, size === 'l' ? 12 : 6) as u (u.id)}<button onclick={() => go('chat')} aria-label={u.display}><Avatar user={u} size={size === 'l' ? 40 : 32} status decoration={false} /></button>{/each}</div>
    {/if}
  {/if}
</div>

<style>
  .ch {
    font-size: calc(var(--k) * 13px);
  }
  .hd {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: calc(var(--k) * 8px);
    font-size: calc(var(--k) * 12px);
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--muted);
  }
  .big {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    text-align: left;
  }
  .n {
    font-size: calc(var(--k) * 48px);
    font-weight: 300;
    line-height: 1;
    letter-spacing: -0.03em;
  }
  .sub {
    color: var(--muted);
    font-weight: 550;
  }
  .from {
    margin-top: auto;
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
  }
  .from b {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-weight: 600;
  }
  .calm {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 3px;
  }
  .calm.row {
    flex: 0;
    flex-direction: row;
    align-items: center;
    justify-content: flex-start;
    gap: 10px;
  }
  .calm.row div {
    display: flex;
    flex-direction: column;
  }
  .calm span:not(.ok) {
    color: var(--muted);
  }
  .ok {
    display: grid;
    place-items: center;
    width: calc(var(--k) * 30px);
    height: calc(var(--k) * 30px);
    margin-bottom: 4px;
    border-radius: 50%;
    background: color-mix(in srgb, var(--text) 10%, transparent);
    font-size: calc(var(--k) * 15px);
  }
  .row .ok {
    margin: 0;
  }
  .faces {
    margin-top: auto;
    display: flex;
    flex-wrap: wrap;
    gap: calc(var(--k) * 6px);
  }
  .list {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    gap: calc(var(--k) * 2px);
    min-height: 0;
  }
  .it {
    display: flex;
    align-items: center;
    gap: calc(var(--k) * 10px);
    padding: calc(var(--k) * 4px);
    margin: 0 calc(var(--k) * -4px);
    border-radius: calc(var(--k) * 10px);
    text-align: left;
    animation: rise 420ms var(--ease) both;
    animation-delay: calc(var(--i) * 40ms);
  }
  .it:hover {
    background: var(--hover);
  }
  .hash {
    display: grid;
    place-items: center;
    width: 34px;
    height: 34px;
    border-radius: 50%;
    background: color-mix(in srgb, var(--text) 9%, transparent);
  }
  .tx {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
  }
  .t1 {
    display: flex;
    gap: 5px;
  }
  .t1 b,
  .t2 {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .t1 b {
    font-weight: 650;
  }
  .t1 i {
    font-style: normal;
    font-weight: 700;
    color: var(--muted);
  }
  .t2 {
    color: var(--muted);
  }
  .it em {
    min-width: calc(var(--k) * 20px);
    height: calc(var(--k) * 20px);
    padding: 0 6px;
    border-radius: 99px;
    background: var(--text);
    color: var(--bg);
    font: 700 calc(var(--k) * 11px) / calc(var(--k) * 20px) var(--font);
    text-align: center;
    font-style: normal;
  }
  @keyframes rise {
    from {
      opacity: 0;
      transform: translateY(5px);
    }
  }
</style>
