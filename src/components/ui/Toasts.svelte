<script>
  // Toasts: top right, out of the way of the Shards menu at the bottom. Each counts down while it shows,
  // pauses while the pointer is on it, and can be swiped (or clicked) away.
  import { fly } from 'svelte/transition';
  import { flip } from 'svelte/animate';
  import { cubicOut } from 'svelte/easing';
  import { ui, dismissToast } from '../../lib/state.svelte.js';
  import Avatar from '../profile/Avatar.svelte';
  import { Pin, Bookmark, Link, Ghost, Zap, TriangleAlert, Trash2, Check, AlarmClock, MessageSquare, Download, X } from '@lucide/svelte';

  const ICONS = { pin: Pin, bookmark: Bookmark, link: Link, cloak: Ghost, engine: Zap, alert: TriangleAlert, trash: Trash2, timer: AlarmClock, chat: MessageSquare, update: Download };

  // Each toast's own countdown, paused on hover.
  function life(node, t) {
    let left = t.duration;
    let started = performance.now();
    let timer = setTimeout(() => dismissToast(t.id), left);
    const pause = () => {
      clearTimeout(timer);
      left -= performance.now() - started;
      node.classList.add('held');
    };
    const resume = () => {
      started = performance.now();
      clearTimeout(timer);
      timer = setTimeout(() => dismissToast(t.id), Math.max(left, 1200));
      node.classList.remove('held');
    };
    node.addEventListener('pointerenter', pause);
    node.addEventListener('pointerleave', resume);
    return { destroy: () => clearTimeout(timer) };
  }

  function open(t, e) {
    if (e.target.closest('button')) return;
    if (t.onclick) {
      t.onclick();
      dismissToast(t.id);
    }
  }
</script>

<div class="toasts" aria-live="polite">
  {#each ui.toasts as t (t.id)}
    {@const I = ICONS[t.icon] ?? Check}
    <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
    <div
      class="toast"
      class:rich={t.title}
      class:link={t.onclick}
      style:--d="{t.duration}ms"
      use:life={t}
      onclick={(e) => open(t, e)}
      animate:flip={{ duration: 320, easing: cubicOut }}
      in:fly={{ x: 40, duration: 420, easing: cubicOut }}
      out:fly={{ x: 40, duration: 280, easing: cubicOut }}
      role="status"
    >
      {#if t.user}
        <Avatar user={t.user} size={34} decoration={false} />
      {:else}
        <span class="ic"><I size={15} strokeWidth={1.9} /></span>
      {/if}
      <div class="tx">
        {#if t.title}<b>{t.title}</b>{/if}
        <span>{t.text}</span>
        {#if t.actions.length}
          <div class="acts">
            {#each t.actions as a, i (a.label)}
              <button class:primary={i === 0} onclick={() => (a.run(), dismissToast(t.id))}>{a.label}</button>
            {/each}
          </div>
        {/if}
      </div>
      <button class="x" onclick={() => dismissToast(t.id)} aria-label="Dismiss"><X size={13} /></button>
      <i class="clock"></i>
    </div>
  {/each}
</div>

<style>
  .toasts {
    position: fixed;
    top: 14px;
    right: 14px;
    z-index: 950;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 8px;
    pointer-events: none;
  }
  .toast {
    position: relative;
    pointer-events: auto;
    display: flex;
    align-items: center;
    gap: 11px;
    width: max-content;
    min-width: 220px;
    max-width: min(360px, 90vw);
    padding: 10px 34px 10px 12px;
    border-radius: 16px;
    background: color-mix(in srgb, var(--raised) 94%, transparent);
    backdrop-filter: blur(20px) saturate(1.3);
    box-shadow:
      0 0 0 1px var(--line),
      0 16px 40px -18px rgba(0, 0, 0, 0.7);
    font-size: 13px;
    overflow: hidden;
    transition: transform 240ms var(--spring);
  }
  .toast.rich {
    width: 340px;
    align-items: flex-start;
    padding: 12px 34px 12px 12px;
  }
  .toast.link {
    cursor: pointer;
  }
  .toast.link:hover {
    transform: translateX(-3px);
  }
  .ic {
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    flex: none;
    border-radius: 9px;
    background: color-mix(in srgb, var(--text) 9%, transparent);
    color: var(--text);
  }
  .tx {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }
  .tx b {
    font-size: 13px;
    font-weight: 650;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .rich .tx span {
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
    color: var(--text);
    transition: background var(--t);
  }
  .acts button:hover {
    background: color-mix(in srgb, var(--text) 16%, transparent);
  }
  .acts button.primary {
    background: var(--text);
    color: var(--bg);
  }
  .x {
    position: absolute;
    top: 8px;
    right: 8px;
    display: grid;
    place-items: center;
    width: 20px;
    height: 20px;
    border-radius: 6px;
    color: var(--faint);
    opacity: 0;
    transition:
      opacity var(--t),
      background var(--t);
  }
  .toast:hover .x {
    opacity: 1;
  }
  .x:hover {
    background: var(--hover);
    color: var(--text);
  }
  /* How long it has left, as a hairline along the bottom; it stops while held. */
  .clock {
    position: absolute;
    left: 0;
    bottom: 0;
    height: 2px;
    width: 100%;
    background: color-mix(in srgb, var(--text) 22%, transparent);
    transform-origin: left;
    animation: run var(--d) linear forwards;
  }
  .toast:global(.held) .clock {
    animation-play-state: paused;
  }
  @keyframes run {
    to {
      transform: scaleX(0);
    }
  }
</style>
