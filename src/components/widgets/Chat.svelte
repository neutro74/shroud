<script>
  import { chat, userOf, channelOf, dmPeer, go } from '../../lib/chat.svelte.js';
  import { go as goShard } from '../../lib/shards.js';
  import { account } from '../../lib/account.svelte.js';
  import Avatar from '../profile/Avatar.svelte';
  import { MessagesSquare, AtSign, Hash } from '@lucide/svelte';

  let { size } = $props();
  const items = $derived(
    Object.entries(chat.unread)
      .map(([id, u]) => ({ id, u, c: channelOf(id) }))
      .filter((x) => x.c)
      .sort((a, b) => (b.u.mention ? 1 : 0) - (a.u.mention ? 1 : 0) || b.u.n - a.u.n),
  );
  const online = $derived(Object.values(chat.users).filter((u) => u.id !== account.user?.id && u.status && u.status !== 'offline').slice(0, 6));
  function open(id) {
    go(id);
    goShard('chat');
  }
</script>

<div class="cw">
  <div class="head"><MessagesSquare size={15} strokeWidth={1.7} /> Chat</div>
  {#if items.length}
    <div class="list">
      {#each items.slice(0, size === 'l' ? 6 : size === 'm' ? 3 : 2) as x (x.id)}
        <button class="it" onclick={() => open(x.id)}>
          {#if x.c.kind === 'dm'}<Avatar user={dmPeer(x.c)} size={20} decoration={false} />{:else if x.u.mention}<AtSign size={15} />{:else}<Hash size={15} />{/if}
          <span>{x.c.kind === 'dm' ? dmPeer(x.c)?.display : x.c.name}</span>
          <em>{x.u.n}</em>
        </button>
      {/each}
    </div>
  {:else}
    <button class="quiet" onclick={() => goShard('chat')}>All caught up</button>
  {/if}
  {#if size !== 's' && online.length}
    <div class="online">
      {#each online as u (u.id)}<Avatar user={u} size={24} status decoration={false} />{/each}
      <span>online</span>
    </div>
  {/if}
</div>

<style>
  .cw {
    height: 100%;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .head {
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 12.5px;
    font-weight: 600;
    color: var(--muted);
  }
  .list {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .it {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 8px;
    margin: 0 -8px;
    border-radius: 10px;
    text-align: left;
  }
  .it:hover {
    background: var(--hover);
  }
  .it span {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-weight: 550;
  }
  .it em {
    font-style: normal;
    min-width: 18px;
    height: 18px;
    padding: 0 5px;
    display: grid;
    place-items: center;
    border-radius: 99px;
    background: var(--text);
    color: var(--bg);
    font-size: 10.5px;
    font-weight: 700;
  }
  .quiet {
    flex: 1;
    display: grid;
    place-items: center;
    color: var(--faint);
    font-size: 13px;
  }
  .online {
    margin-top: auto;
    display: flex;
    align-items: center;
    gap: 4px;
  }
  .online span {
    margin-left: 4px;
    font-size: 11.5px;
    color: var(--faint);
  }
</style>
