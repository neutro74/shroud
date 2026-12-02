<script>
  // Friends: who's online, as faces (small) or a list with a message button.
  import { friends } from '../../../lib/notes.svelte.js';
  import { chat, openDm, go as goChannel } from '../../../lib/chat.svelte.js';
  import { go } from '../../../lib/shards.js';
  import Avatar from '../../profile/Avatar.svelte';
  import { Users, MessageSquare } from '@lucide/svelte';

  let { size } = $props();
  const people = $derived(
    friends.friends
      .map((f) => chat.users[f.id])
      .filter(Boolean)
      .sort((a, b) => (a.status === 'offline' ? 1 : 0) - (b.status === 'offline' ? 1 : 0)),
  );
  const online = $derived(people.filter((u) => u.status && u.status !== 'offline'));
  const toFriends = () => (goChannel('@friends'), go('chat'));
  const message = (u) => (openDm(u.id), go('chat'));
  const STATUS = { online: 'Online', idle: 'Away', dnd: 'Busy', offline: 'Offline' };
</script>

<div class="wg fr {size}">
  <button class="hd" onclick={toFriends}><Users size="1.05em" /> Friends <em>{online.length} online</em></button>
  {#if !people.length}
    <button class="empty" onclick={toFriends}>Add friends in Chat to see who’s around.</button>
  {:else if size === 's'}
    <div class="grid">
      {#each people.slice(0, 4) as u (u.id)}
        <button onclick={() => message(u)} aria-label={u.display}><Avatar user={u} size={44} status decoration={false} /></button>
      {/each}
    </div>
  {:else}
    <div class="list">
      {#each people.slice(0, size === 'l' ? 7 : 3) as u, i (u.id)}
        <div class="it" style:--i={i}>
          <Avatar user={u} size={32} status decoration={false} />
          <span class="tx"><b>{u.display}</b><em>{u.profile?.customStatus || STATUS[u.status] || 'Offline'}</em></span>
          <button onclick={() => message(u)} aria-label="Message {u.display}"><MessageSquare size="1em" /></button>
        </div>
      {/each}
    </div>
  {/if}
</div>

<style>
  .fr {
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
  .hd em {
    margin-left: auto;
    font-style: normal;
    font-weight: 550;
    text-transform: none;
    letter-spacing: 0;
    color: var(--faint);
  }
  .empty {
    flex: 1;
    color: var(--muted);
    text-align: left;
  }
  .grid {
    flex: 1;
    display: grid;
    grid-template-columns: 1fr 1fr;
    place-items: center;
  }
  .grid button {
    transition: transform 220ms var(--spring);
  }
  .grid button:hover {
    transform: scale(1.08);
  }
  .list {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: calc(var(--k) * 4px);
  }
  .it {
    display: flex;
    align-items: center;
    gap: 10px;
    animation: rise 420ms var(--ease) both;
    animation-delay: calc(var(--i) * 40ms);
  }
  .tx {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
  }
  .tx b,
  .tx em {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .tx b {
    font-weight: 600;
  }
  .tx em {
    font-style: normal;
    color: var(--muted);
  }
  .it button {
    display: grid;
    place-items: center;
    width: calc(var(--k) * 30px);
    height: calc(var(--k) * 30px);
    border-radius: 50%;
    color: var(--muted);
    background: color-mix(in srgb, var(--text) 8%, transparent);
  }
  .it button:hover {
    color: var(--text);
  }
  @keyframes rise {
    from {
      opacity: 0;
      transform: translateY(5px);
    }
  }
</style>
