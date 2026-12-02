<script>
  // Friends: who's online first, with a message button; requests waiting on you.
  import { friends } from '../../lib/notes.svelte.js';
  import { chat, openDm, go as goChannel } from '../../lib/chat.svelte.js';
  import { go } from '../../lib/shards.js';
  import Avatar from '../profile/Avatar.svelte';
  import { Users, MessageSquare, UserPlus } from '@lucide/svelte';

  let { size } = $props();
  const people = $derived(
    friends.friends
      .map((f) => chat.users[f.id])
      .filter(Boolean)
      .sort((a, b) => (a.status === 'offline' ? 1 : 0) - (b.status === 'offline' ? 1 : 0)),
  );
  const online = $derived(people.filter((u) => u.status && u.status !== 'offline').length);
  const toFriends = () => (go('chat'), goChannel('@friends'));
  const message = (u) => (openDm(u.id), go('chat'));
</script>

<div class="fw">
  <button class="head" onclick={toFriends}><Users size={15} strokeWidth={1.7} /> Friends <span>{online} online</span>
    {#if friends.incoming.length}<em>{friends.incoming.length}</em>{/if}
  </button>
  {#if people.length}
    {#if size === 's'}
      <div class="faces">{#each people.slice(0, 6) as u (u.id)}<button onclick={() => message(u)} aria-label="Message {u.display}"><Avatar user={u} size={34} status decoration={false} /></button>{/each}</div>
    {:else}
      <div class="list">
        {#each people.slice(0, size === 'l' ? 6 : 2) as u (u.id)}
          <div class="it" class:off={u.status === 'offline'}>
            <Avatar user={u} size={30} status decoration={false} />
            <span class="nm"><b>{u.display}</b><em>{u.profile?.customStatus || (u.status === 'offline' ? 'Offline' : 'Online')}</em></span>
            <button onclick={() => message(u)} aria-label="Message {u.display}"><MessageSquare size={14} /></button>
          </div>
        {/each}
      </div>
    {/if}
  {:else}
    <button class="none" onclick={toFriends}><UserPlus size={18} strokeWidth={1.6} /> Add a friend</button>
  {/if}
</div>

<style>
  .fw {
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
  .head span {
    font-weight: 500;
    color: var(--faint);
  }
  .head em {
    margin-left: auto;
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
  .faces {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .list {
    display: flex;
    flex-direction: column;
    margin: 0 -8px;
  }
  .it {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 6px 8px;
    border-radius: 12px;
    transition: background var(--t);
  }
  .it:hover {
    background: var(--hover);
  }
  .it.off {
    opacity: 0.55;
  }
  .nm {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
  }
  .nm b {
    font-size: 13.5px;
    font-weight: 600;
  }
  .nm em {
    font-style: normal;
    font-size: 12px;
    color: var(--muted);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .it button {
    display: grid;
    place-items: center;
    width: 30px;
    height: 30px;
    border-radius: 50%;
    color: var(--muted);
    opacity: 0;
    transition: opacity var(--t);
  }
  .it:hover button {
    opacity: 1;
    background: color-mix(in srgb, var(--text) 8%, transparent);
  }
  .none {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    color: var(--muted);
  }
  .none:hover {
    color: var(--text);
  }
</style>
