<script>
  // Notifications: the newest from the notification center; opening one goes where it's about.
  import { notes, describe, openNote, center } from '../../lib/notes.svelte.js';
  import { chat } from '../../lib/chat.svelte.js';
  import Avatar from '../profile/Avatar.svelte';
  import { Bell, Check } from '@lucide/svelte';

  let { size } = $props();
  const list = $derived(notes.list.slice(0, size === 'l' ? 6 : size === 'm' ? 2 : 1));
  const unread = $derived(notes.list.filter((n) => !n.read).length);
</script>

<div class="iw">
  <button class="head" onclick={() => (center.open = true)}><Bell size={15} strokeWidth={1.7} /> Notifications {#if unread}<em>{unread}</em>{/if}</button>
  {#each list as n (n.id)}
    {@const d = describe(n)}
    <button class="it" class:unread={!n.read} onclick={() => openNote(n)}>
      {#if n.data.from}<Avatar user={chat.users[n.data.from.id] ?? n.data.from} size={28} decoration={false} />{/if}
      <span class="tx"><b>{d.title}</b>{#if size !== 's'}<em>{d.text}</em>{/if}</span>
    </button>
  {:else}
    <div class="calm"><span class="ok"><Check size={15} /></span> Nothing new</div>
  {/each}
</div>

<style>
  .iw {
    display: flex;
    flex-direction: column;
    gap: 6px;
    height: 100%;
  }
  .head {
    display: flex;
    align-items: center;
    gap: 7px;
    margin-bottom: 4px;
    color: var(--muted);
    font-size: 12.5px;
    font-weight: 600;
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
  .it {
    position: relative;
    display: flex;
    align-items: center;
    gap: 10px;
    margin: 0 -8px;
    padding: 6px 8px;
    border-radius: 12px;
    text-align: left;
    transition: background var(--t);
  }
  .it:hover {
    background: var(--hover);
  }
  .it.unread::after {
    content: '';
    position: absolute;
    right: 10px;
    top: 50%;
    width: 6px;
    height: 6px;
    margin-top: -3px;
    border-radius: 50%;
    background: var(--text);
  }
  .tx {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    padding-right: 14px;
  }
  .tx b {
    font-size: 13px;
    font-weight: 600;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .tx em {
    font-style: normal;
    font-size: 12px;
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
</style>
