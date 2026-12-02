<script>
  // Notifications: the newest from the notification center; a tap goes where it's about.
  import { notes, describe, openNote, center } from '../../../lib/notes.svelte.js';
  import { chat } from '../../../lib/chat.svelte.js';
  import Avatar from '../../profile/Avatar.svelte';
  import { Bell, Check } from '@lucide/svelte';

  let { size } = $props();
  const list = $derived(notes.list.slice(0, size === 'l' ? 6 : 3));
  const unread = $derived(notes.list.filter((n) => !n.read).length);
  const ago = (t) => {
    const s = (Date.now() - t) / 1000;
    return s < 60 ? 'now' : s < 3600 ? `${Math.floor(s / 60)}m` : s < 86400 ? `${Math.floor(s / 3600)}h` : `${Math.floor(s / 86400)}d`;
  };
</script>

<div class="wg ib {size}">
  <button class="hd" onclick={() => (center.open = true)}><Bell size="1.05em" /> Notifications {#if unread}<em>{unread} new</em>{/if}</button>
  {#if !list.length}
    <div class="calm"><span class="ok"><Check size="1em" /></span><span>Nothing new</span></div>
  {:else}
    <div class="list">
      {#each list as n, i (n.id)}
        {@const d = describe(n)}
        {@const who = n.data.from ? (chat.users[n.data.from.id] ?? n.data.from) : null}
        <button class="it" class:unread={!n.read} style:--i={i} onclick={() => openNote(n)}>
          {#if who}<Avatar user={who} size={30} decoration={false} />{:else}<span class="bi"><Bell size="1em" /></span>{/if}
          <span class="tx"><b>{d.title}</b><span>{d.text}</span></span>
          <em>{ago(n.at)}</em>
        </button>
      {/each}
    </div>
  {/if}
</div>

<style>
  .ib {
    font-size: calc(var(--k) * 13px);
  }
  .hd {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: calc(var(--k) * 6px);
    font-size: calc(var(--k) * 12px);
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--muted);
  }
  .hd em {
    margin-left: auto;
    font-style: normal;
    text-transform: none;
    letter-spacing: 0;
    color: var(--text);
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
    width: calc(var(--k) * 30px);
    height: calc(var(--k) * 30px);
    border-radius: 50%;
    background: color-mix(in srgb, var(--text) 10%, transparent);
    color: var(--text);
  }
  .list {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: calc(var(--k) * 2px);
    min-height: 0;
  }
  .it {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: calc(var(--k) * 5px);
    margin: 0 calc(var(--k) * -5px);
    border-radius: calc(var(--k) * 10px);
    text-align: left;
    animation: rise 420ms var(--ease) both;
    animation-delay: calc(var(--i) * 40ms);
  }
  .it:hover {
    background: var(--hover);
  }
  .bi {
    display: grid;
    place-items: center;
    width: 30px;
    height: 30px;
    border-radius: 50%;
    background: color-mix(in srgb, var(--text) 9%, transparent);
  }
  .tx {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
  }
  .tx b,
  .tx span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .tx b {
    font-weight: 600;
  }
  .tx span {
    color: var(--muted);
  }
  .it.unread .tx b::before {
    content: '';
    display: inline-block;
    width: 6px;
    height: 6px;
    margin-right: 6px;
    vertical-align: middle;
    border-radius: 50%;
    background: var(--text);
  }
  .it em {
    font-style: normal;
    font-size: calc(var(--k) * 11px);
    color: var(--faint);
  }
  @keyframes rise {
    from {
      opacity: 0;
      transform: translateY(5px);
    }
  }
</style>
