<script>
  // The notification center: comes out of the right edge (the bell in the Shards menu, or Alt+N).
  // What's listed is read once you've had it open; clear one, or all.
  import { fly, fade } from 'svelte/transition';
  import { flip } from 'svelte/animate';
  import { cubicOut } from 'svelte/easing';
  import EdgePanel from './ui/EdgePanel.svelte';
  import Avatar from './profile/Avatar.svelte';
  import { tip } from '../lib/tooltip.js';
  import { notes, center, describe, openNote, markRead, clearNote, acceptFriend, removeFriend, relation } from '../lib/notes.svelte.js';
  import { chat } from '../lib/chat.svelte.js';
  import { ui } from '../lib/state.svelte.js';
  import { Bell, CheckCheck, Trash2, X } from '@lucide/svelte';

  let box = $state();
  // Clicks inside a web page never reach Veil, so a page taking focus, or another Shard, closes it too.
  let space = ui.space;
  $effect(() => {
    if (ui.space !== space) {
      space = ui.space;
      center.open = false;
    }
  });
  let opened = 0;
  $effect(() => {
    if (center.open) {
      opened = Date.now();
      // Everything the toasts were saying is in the list now.
      ui.toasts = ui.toasts.filter((t) => !t.key?.startsWith('note-'));
    }
    else if (opened && notes.list.some((n) => !n.read)) {
      opened = 0;
      markRead(notes.list.filter((n) => !n.read).map((n) => n.id));
    }
  });

  const day = 86400000;
  const groups = $derived.by(() => {
    const start = new Date().setHours(0, 0, 0, 0);
    const today = notes.list.filter((n) => n.at >= start);
    const earlier = notes.list.filter((n) => n.at < start);
    return [
      ['Today', today],
      ['Earlier', earlier],
    ].filter(([, l]) => l.length);
  });
  function ago(t) {
    const s = (Date.now() - t) / 1000;
    if (s < 60) return 'now';
    if (s < 3600) return `${Math.floor(s / 60)}m`;
    if (s * 1000 < day) return `${Math.floor(s / 3600)}h`;
    return new Date(t).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  }
  const unread = $derived(notes.list.filter((n) => !n.read).length);
</script>

<svelte:window
  onkeydown={(e) => {
    if (e.altKey && e.code === 'KeyN' && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      center.open = !center.open;
    } else if (center.open && e.key === 'Escape') center.open = false;
  }}
  onpointerdown={(e) => center.open && box && !box.contains(e.target) && !e.target.closest?.('.bell, .toast') && (center.open = false)}
  onblur={() => setTimeout(() => center.open && document.activeElement?.tagName === 'IFRAME' && (center.open = false))}
/>

{#if center.open}
  <EdgePanel edge="right" radius={26} class="notes-panel" label="Notifications">
    <div class="wrap" bind:this={box}>
      <header>
        <h3>Notifications</h3>
        {#if unread}<span class="n" transition:fade={{ duration: 150 }}>{unread}</span>{/if}
        <span class="grow"></span>
        {#if notes.list.length}
          <button class="icon-btn" use:tip={'Mark all read'} onclick={() => markRead()} disabled={!unread}><CheckCheck size={16} /></button>
          <button class="icon-btn" use:tip={'Clear all'} onclick={() => clearNote()}><Trash2 size={15} /></button>
        {/if}
        <button class="icon-btn" use:tip={'Close'} onclick={() => (center.open = false)}><X size={16} /></button>
      </header>
      <div class="list">
        {#each groups as [label, list] (label)}
          <h4 transition:fade={{ duration: 150 }}>{label}</h4>
          {#each list as n, i (n.id)}
            {@const d = describe(n)}
            {@const who = n.data.from ? (chat.users[n.data.from.id] ?? n.data.from) : null}
            <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
            <div class="note" class:unread={!n.read} onclick={(e) => !e.target.closest('button') && openNote(n)} animate:flip={{ duration: 280, easing: cubicOut }} in:fly={{ x: 24, duration: 360, delay: Math.min(i, 8) * 30, easing: cubicOut }} out:fly={{ x: 24, duration: 220 }}>
              {#if who}<Avatar user={who} size={36} decoration={false} />{:else}<span class="ic"><Bell size={16} /></span>{/if}
              <div class="tx">
                <div class="top"><b>{d.title}</b><time>{ago(n.at)}</time></div>
                <span>{d.text}</span>
                {#if n.kind === 'friend-request' && relation(n.data.from.id) === 'incoming'}
                  <div class="acts">
                    <button class="primary" onclick={() => acceptFriend(n.data.from.id)}>Accept</button>
                    <button onclick={() => removeFriend(n.data.from.id)}>Decline</button>
                  </div>
                {/if}
              </div>
              <button class="x" onclick={() => clearNote(n.id)} aria-label="Clear"><X size={13} /></button>
            </div>
          {/each}
        {:else}
          <div class="empty" in:fade={{ duration: 300, delay: 120 }}>
            <span class="bellc"><Bell size={22} strokeWidth={1.6} /></span>
            <b>You're all caught up</b>
            <span>Mentions, messages and friend requests show up here.</span>
          </div>
        {/each}
      </div>
    </div>
  </EdgePanel>
{/if}

<style>
  :global(.notes-panel) {
    top: 64px;
    bottom: 64px;
  }
  :global(.notes-panel .content) {
    height: 100%;
  }
  .wrap {
    display: flex;
    flex-direction: column;
    width: 360px;
    height: 100%;
    padding: 16px 12px 12px 16px;
  }
  header {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 0 4px 10px;
  }
  h3 {
    margin: 0;
    font-size: 16px;
    font-weight: 650;
  }
  .n {
    min-width: 20px;
    height: 20px;
    padding: 0 6px;
    border-radius: 99px;
    background: var(--text);
    color: var(--bg);
    font-size: 11.5px;
    font-weight: 700;
    display: grid;
    place-items: center;
  }
  .grow {
    flex: 1;
  }
  .list {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    margin-right: -6px;
    padding-right: 6px;
  }
  h4 {
    margin: 10px 6px 6px;
    font-size: 11.5px;
    font-weight: 600;
    color: var(--faint);
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }
  .note {
    position: relative;
    display: flex;
    gap: 11px;
    padding: 10px 30px 10px 10px;
    border-radius: 14px;
    cursor: pointer;
    transition: background var(--t);
  }
  .note:hover {
    background: var(--hover);
  }
  .note.unread::before {
    content: '';
    position: absolute;
    left: -2px;
    top: 50%;
    width: 4px;
    height: 18px;
    margin-top: -9px;
    border-radius: 2px;
    background: var(--text);
  }
  .ic,
  .bellc {
    display: grid;
    place-items: center;
    width: 36px;
    height: 36px;
    flex: none;
    border-radius: 50%;
    background: color-mix(in srgb, var(--text) 9%, transparent);
  }
  .tx {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 2px;
    font-size: 13px;
  }
  .top {
    display: flex;
    gap: 8px;
    align-items: baseline;
  }
  .top b {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-weight: 600;
  }
  .note:not(.unread) .top b {
    font-weight: 500;
    color: var(--muted);
  }
  time {
    flex: none;
    font-size: 11.5px;
    color: var(--faint);
  }
  .tx > span {
    color: var(--muted);
    display: -webkit-box;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .acts {
    display: flex;
    gap: 6px;
    margin-top: 8px;
  }
  .acts button {
    height: 28px;
    padding: 0 12px;
    border-radius: 9px;
    font-size: 12.5px;
    font-weight: 600;
    background: color-mix(in srgb, var(--text) 9%, transparent);
  }
  .acts button.primary {
    background: var(--text);
    color: var(--bg);
  }
  .x {
    position: absolute;
    top: 8px;
    right: 6px;
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    border-radius: 7px;
    color: var(--faint);
    opacity: 0;
    transition: opacity var(--t);
  }
  .note:hover .x {
    opacity: 1;
  }
  .x:hover {
    background: var(--hover);
    color: var(--text);
  }
  .empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    padding: 70px 20px;
    text-align: center;
    color: var(--muted);
    font-size: 13px;
  }
  .empty b {
    margin-top: 8px;
    color: var(--text);
    font-size: 14px;
  }
</style>
