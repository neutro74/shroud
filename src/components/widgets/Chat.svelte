<script>
  // Chat at a glance: unread conversations with the newest message, or who's around when you're caught up.
  import { chat, channelOf, dmPeer, userOf, go, loadMessages } from '../../lib/chat.svelte.js';
  import { go as goShard } from '../../lib/shards.js';
  import { account } from '../../lib/account.svelte.js';
  import { friends } from '../../lib/notes.svelte.js';
  import Avatar from '../profile/Avatar.svelte';
  import { MessagesSquare, Hash, ArrowUpRight, Check } from '@lucide/svelte';

  let { size } = $props();
  const items = $derived(
    Object.entries(chat.unread)
      .map(([id, u]) => ({ id, u, c: channelOf(id), m: chat.latest[id] ?? chat.messages[id]?.items?.at(-1) }))
      .filter((x) => x.c)
      .sort((a, b) => (b.u.mention ? 1 : 0) - (a.u.mention ? 1 : 0) || (b.m?.id ?? 0) - (a.m?.id ?? 0)),
  );
  const friendIds = $derived(new Set(friends.friends.map((f) => f.id)));
  const online = $derived(
    Object.values(chat.users)
      .filter((u) => u.id !== account.user?.id && u.status && u.status !== 'offline')
      .sort((a, b) => (friendIds.has(b.id) ? 1 : 0) - (friendIds.has(a.id) ? 1 : 0)),
  );
  const max = $derived(size === 'l' ? 5 : size === 'm' ? 2 : 1);
  // Conversations that were unread before Veil opened: their newest message, for the preview.
  $effect(() => {
    for (const x of items.slice(0, max)) if (!x.m && !chat.messages[x.id]) loadMessages(x.id).catch(() => {});
  });
  function open(id) {
    go(id);
    goShard('chat');
  }
  const who = (x) => (x.c.kind === 'dm' ? dmPeer(x.c) : x.m ? userOf(x.m.author) : null);
</script>

<div class="cw">
  <button class="head" onclick={() => goShard('chat')}>
    <MessagesSquare size={15} strokeWidth={1.7} /> Chat
    {#if items.length}<em>{items.reduce((n, x) => n + x.u.n, 0)}</em>{/if}
    <span class="go"><ArrowUpRight size={14} /></span>
  </button>
  {#if items.length}
    <div class="list">
      {#each items.slice(0, max) as x (x.id)}
        {@const p = who(x)}
        <button class="it" onclick={() => open(x.id)}>
          {#if p}<Avatar user={p} size={size === 's' ? 26 : 32} decoration={false} />{:else}<span class="hash"><Hash size={15} /></span>{/if}
          <span class="tx">
            <span class="t1"><b>{x.c.kind === 'dm' ? p?.display : '#' + x.c.name}</b>{#if x.u.mention}<i>@</i>{/if}</span>
            {#if size !== 's'}<span class="t2">{x.m ? (x.c.kind === 'dm' ? '' : (userOf(x.m.author)?.display ?? '') + ': ') + (x.m.body || 'Sent a file') : `${x.u.n} new`}</span>{/if}
          </span>
          {#if x.u.n > 1}<em>{x.u.n}</em>{/if}
        </button>
      {/each}
    </div>
  {:else}
    <div class="calm">
      <span class="ok"><Check size={15} /></span>
      <span>All caught up</span>
    </div>
  {/if}
  {#if online.length && (size !== 's' || !items.length)}
    <div class="online">
      <span class="faces">{#each online.slice(0, size === 's' ? 4 : 6) as u (u.id)}<Avatar user={u} size={24} status decoration={false} ring="var(--surface)" />{/each}</span>
      <span>{online.length} online</span>
    </div>
  {/if}
</div>

<style>
  .cw {
    display: flex;
    flex-direction: column;
    gap: 10px;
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
  .head em,
  .it em {
    font-style: normal;
    min-width: 18px;
    height: 18px;
    padding: 0 5px;
    border-radius: 99px;
    background: var(--text);
    color: var(--bg);
    font-size: 10.5px;
    font-weight: 700;
    display: grid;
    place-items: center;
  }
  .go {
    margin-left: auto;
    opacity: 0;
    transition: opacity var(--t);
  }
  .cw:hover .go {
    opacity: 1;
  }
  .list {
    display: flex;
    flex-direction: column;
    gap: 2px;
    margin: 0 -8px;
  }
  .it {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 6px 8px;
    border-radius: 12px;
    text-align: left;
    transition: background var(--t);
  }
  .it:hover {
    background: var(--hover);
  }
  .hash {
    display: grid;
    place-items: center;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: color-mix(in srgb, var(--text) 7%, transparent);
    color: var(--muted);
    flex: none;
  }
  .tx {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
  }
  .t1 {
    display: flex;
    gap: 6px;
    align-items: baseline;
  }
  .t1 b {
    font-size: 13.5px;
    font-weight: 600;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .t1 i {
    font-style: normal;
    font-weight: 700;
    font-size: 12px;
  }
  .t2 {
    font-size: 12.5px;
    color: var(--muted);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .calm {
    flex: 1;
    display: flex;
    align-items: center;
    gap: 10px;
    color: var(--muted);
    font-size: 14px;
  }
  .ok {
    display: grid;
    place-items: center;
    width: 30px;
    height: 30px;
    border-radius: 50%;
    background: color-mix(in srgb, var(--text) 8%, transparent);
    color: var(--text);
  }
  .online {
    margin-top: auto;
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 12px;
    color: var(--muted);
  }
  .faces {
    display: flex;
  }
  .faces :global(.av + .av) {
    margin-left: -7px;
  }
</style>
