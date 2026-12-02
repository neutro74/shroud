<script>
  // Friends: who's online, everyone, requests waiting on you (or them), and adding someone by username.
  import { fly, fade } from 'svelte/transition';
  import { flip } from 'svelte/animate';
  import { cubicOut } from 'svelte/easing';
  import { friends, addFriend, acceptFriend, removeFriend, loadFriends } from '../../lib/notes.svelte.js';
  import { chat, openDm } from '../../lib/chat.svelte.js';
  import { tip } from '../../lib/tooltip.js';
  import Avatar from '../profile/Avatar.svelte';
  import { MessageSquare, Check, X, UserPlus, UserMinus, Users } from '@lucide/svelte';

  let { onuser } = $props();
  let tab = $state('online');
  let name = $state('');
  let msg = $state(null);
  let busy = $state(false);

  $effect(() => {
    if (!friends.loaded) loadFriends();
  });

  const user = (id) => chat.users[id];
  const online = (id) => (user(id)?.status ?? 'offline') !== 'offline';
  const shown = $derived(
    tab === 'online'
      ? friends.friends.filter((f) => online(f.id))
      : tab === 'all'
        ? friends.friends
        : tab === 'pending'
          ? [...friends.incoming.map((f) => ({ ...f, dir: 'in' })), ...friends.outgoing.map((f) => ({ ...f, dir: 'out' }))]
          : [],
  );
  const TABS = $derived([
    ['online', 'Online'],
    ['all', 'All'],
    ['pending', 'Pending', friends.incoming.length],
    ['add', 'Add friend'],
  ]);

  async function add(e) {
    e.preventDefault();
    if (!name.trim() || busy) return;
    busy = true;
    try {
      await addFriend({ username: name });
      msg = { ok: true, text: `Request sent to @${name.trim().replace(/^@/, '')}.` };
      name = '';
    } catch (err) {
      msg = { ok: false, text: err.message };
    } finally {
      busy = false;
    }
  }
  const STATUS = { online: 'Online', idle: 'Idle', dnd: 'Do not disturb', offline: 'Offline' };
</script>

<div class="friends">
  <header class="fh">
    <Users size={19} strokeWidth={1.9} />
    <h2>Friends</h2>
    <span class="sep"></span>
    {#each TABS as [id, label, n] (id)}
      <button class="tb" class:on={tab === id} class:add={id === 'add'} onclick={() => ((tab = id), (msg = null))}>
        {label}{#if n}<i>{n}</i>{/if}
      </button>
    {/each}
  </header>

  <div class="body">
    {#key tab}
      <div class="pane" in:fade={{ duration: 220, delay: 80 }} out:fade={{ duration: 100 }}>
        {#if tab === 'add'}
          <div class="addbox">
            <h3>Add a friend</h3>
            <p>Send a request by their Veil username.</p>
            <form onsubmit={add}>
              <input bind:value={name} placeholder="username" autocomplete="off" spellcheck="false" oninput={() => (msg = null)} />
              <button class="send" disabled={!name.trim() || busy}>Send request</button>
            </form>
            {#if msg}<p class="msg" class:bad={!msg.ok} transition:fly={{ y: -4, duration: 200 }}>{msg.text}</p>{/if}
          </div>
        {:else}
          <h4>{tab === 'online' ? 'Online' : tab === 'all' ? 'All friends' : 'Pending'} — {shown.length}</h4>
          {#each shown as f (f.id + (f.dir ?? ''))}
            {@const u = user(f.id)}
            <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
            <div class="row" onclick={(e) => !e.target.closest('button') && u && onuser(u, e)} animate:flip={{ duration: 260, easing: cubicOut }} in:fly={{ y: 8, duration: 280, easing: cubicOut }} out:fade={{ duration: 150 }}>
              <Avatar user={u} size={36} status decoration={false} />
              <div class="who">
                <b>{u?.display ?? 'Someone'}</b>
                <span>{f.dir === 'in' ? 'Wants to be friends' : f.dir === 'out' ? 'Request sent' : u?.profile?.customStatus || STATUS[u?.status ?? 'offline']}</span>
              </div>
              {#if f.dir === 'in'}
                <button class="rb ok" use:tip={'Accept'} onclick={() => acceptFriend(f.id)}><Check size={17} /></button>
                <button class="rb" use:tip={'Decline'} onclick={() => removeFriend(f.id)}><X size={17} /></button>
              {:else if f.dir === 'out'}
                <button class="rb" use:tip={'Cancel request'} onclick={() => removeFriend(f.id)}><X size={17} /></button>
              {:else}
                <button class="rb" use:tip={'Message'} onclick={() => openDm(f.id)}><MessageSquare size={16} /></button>
                <button class="rb" use:tip={'Remove friend'} onclick={() => confirm(`Remove ${u?.display ?? 'them'} as a friend?`) && removeFriend(f.id)}><UserMinus size={16} /></button>
              {/if}
            </div>
          {:else}
            <div class="none" in:fade={{ duration: 250 }}>
              <UserPlus size={30} strokeWidth={1.4} />
              <p>{tab === 'pending' ? 'No requests right now.' : tab === 'online' && friends.friends.length ? 'None of your friends are online.' : 'No friends yet. Add someone by their username.'}</p>
              {#if tab !== 'pending'}<button class="send" onclick={() => (tab = 'add')}>Add friend</button>{/if}
            </div>
          {/each}
        {/if}
      </div>
    {/key}
  </div>
</div>

<style>
  .friends {
    display: flex;
    flex-direction: column;
    height: 100%;
  }
  .fh {
    display: flex;
    align-items: center;
    gap: 6px;
    height: 52px;
    padding: 0 16px;
    border-bottom: 1px solid var(--line);
    flex: none;
  }
  h2 {
    margin: 0 4px 0 6px;
    font-size: 15px;
    font-weight: 650;
  }
  .sep {
    width: 1px;
    height: 20px;
    background: var(--line);
    margin: 0 8px;
  }
  .tb {
    display: flex;
    align-items: center;
    gap: 6px;
    height: 28px;
    padding: 0 11px;
    border-radius: 8px;
    color: var(--muted);
    font-weight: 550;
    transition:
      background var(--t),
      color var(--t);
  }
  .tb:hover {
    background: var(--hover);
    color: var(--text);
  }
  .tb.on {
    background: color-mix(in srgb, var(--text) 10%, transparent);
    color: var(--text);
  }
  .tb.add {
    background: var(--text);
    color: var(--bg);
  }
  .tb.add.on {
    background: transparent;
    color: var(--text);
    box-shadow: inset 0 0 0 1px var(--line);
  }
  .tb i {
    font-style: normal;
    min-width: 17px;
    height: 17px;
    padding: 0 5px;
    border-radius: 99px;
    background: var(--text);
    color: var(--bg);
    font-size: 10.5px;
    font-weight: 700;
    display: grid;
    place-items: center;
  }
  .body {
    position: relative;
    flex: 1;
    min-height: 0;
  }
  .pane {
    position: absolute;
    inset: 0;
    overflow-y: auto;
    padding: 18px 22px;
  }
  h4 {
    margin: 0 0 8px;
    font-size: 11.5px;
    font-weight: 600;
    color: var(--faint);
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }
  .row {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 9px 10px;
    border-radius: 12px;
    border-top: 1px solid var(--line);
    cursor: pointer;
    transition: background var(--t);
  }
  .row:hover {
    background: var(--hover);
    border-top-color: transparent;
  }
  .row:hover + .row {
    border-top-color: transparent;
  }
  .who {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
  }
  .who b {
    font-weight: 600;
  }
  .who span {
    font-size: 12.5px;
    color: var(--muted);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .rb {
    display: grid;
    place-items: center;
    width: 34px;
    height: 34px;
    border-radius: 50%;
    background: color-mix(in srgb, var(--text) 7%, transparent);
    color: var(--muted);
    transition:
      background var(--t),
      color var(--t),
      transform 220ms var(--spring);
  }
  .rb:hover {
    color: var(--text);
    background: color-mix(in srgb, var(--text) 13%, transparent);
    transform: scale(1.06);
  }
  .rb.ok {
    background: var(--text);
    color: var(--bg);
  }
  .addbox {
    max-width: 560px;
  }
  h3 {
    margin: 0;
    font-size: 16px;
  }
  .addbox p {
    margin: 4px 0 14px;
    color: var(--muted);
    font-size: 13px;
  }
  form {
    display: flex;
    gap: 8px;
    padding: 6px;
    border-radius: 14px;
    background: var(--surface);
    box-shadow: 0 0 0 1px var(--line);
    transition: box-shadow var(--t);
  }
  form:focus-within {
    box-shadow: 0 0 0 1px color-mix(in srgb, var(--text) 40%, transparent);
  }
  form input {
    flex: 1;
    min-width: 0;
    background: none;
    border: 0;
    outline: none;
    padding: 0 10px;
    color: var(--text);
    font-size: 14px;
  }
  .send {
    height: 34px;
    padding: 0 16px;
    border-radius: 10px;
    background: var(--text);
    color: var(--bg);
    font-weight: 600;
    transition:
      opacity var(--t),
      transform 200ms var(--spring);
  }
  .send:disabled {
    opacity: 0.4;
  }
  .send:not(:disabled):active {
    transform: scale(0.96);
  }
  .msg {
    margin-top: 10px !important;
    color: var(--text) !important;
  }
  .msg.bad {
    color: var(--muted) !important;
  }
  .none {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    padding: 70px 20px;
    color: var(--muted);
    text-align: center;
  }
  .none p {
    margin: 0;
  }
</style>
