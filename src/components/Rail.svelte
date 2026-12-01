<script>
  import { tip } from '../lib/tooltip.js';
  import { settings, ui } from '../lib/state.svelte.js';
  import { toggleDrawer } from '../lib/rail.js';
  import { toggleCloak } from '../lib/cloak.svelte.js';
  import { railMenu } from '../lib/menus.js';
  import { Bookmark, History, Code, Ghost, Settings, Sparkles } from '@lucide/svelte';
  import AccountButton from './AccountButton.svelte';

  const top = [
    { id: 'assistant', label: 'Assistant', keys: 'Alt+A', icon: Sparkles },
    { id: 'bookmarks', label: 'Bookmarks', icon: Bookmark },
    { id: 'history', label: 'History', keys: 'Alt+H', icon: History },
    { id: 'devtools', label: 'DevTools', keys: 'Alt+I', icon: Code },
  ];

  let rail = $state();
  let markY = $state(0);
  let markOn = $state(false);

  // The marker glides to whichever panel is open, and fades out in place when none is.
  $effect(() => {
    const id = ui.drawer;
    if (!rail) return;
    const btn = id && rail.querySelector(`[data-id="${id}"]`);
    markOn = !!btn;
    if (btn) markY = btn.offsetTop;
  });
</script>

<nav class="rail" bind:this={rail} aria-label="Panels">
  <span class="ring" class:on={markOn} style:transform="translateY({markY}px)"></span>
  {#each top as item (item.id)}
    <button
      class="r-btn"
      class:on={ui.drawer === item.id}
      data-id={item.id}
      use:tip={{ label: item.label, keys: item.keys, side: 'left', delay: 350 }}
      onclick={() => toggleDrawer(item.id)}
      oncontextmenu={(e) => railMenu(e, item.id)}
    >
      <item.icon size={18} strokeWidth={1.7} />
    </button>
  {/each}
  <span class="spacer"></span>
  <button class="r-btn" class:lit={settings.cloak.enabled} use:tip={{ label: settings.cloak.enabled ? 'Cloak on' : 'Cloak off', keys: 'Alt+C', side: 'left', delay: 350 }} onclick={toggleCloak} oncontextmenu={(e) => railMenu(e, 'cloak')}>
    {#if settings.cloak.enabled}
      <!-- Cloaked: the ghost turns solid, with eyes cut out in the rail's colour. -->
      <svg class="ghost-on" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2a8 8 0 0 0-8 8v12l3-3 2.5 2.5L12 19l2.5 2.5L17 19l3 3V10a8 8 0 0 0-8-8z" fill="var(--text)" stroke="var(--text)" stroke-width="1.7" stroke-linejoin="round" />
        <ellipse cx="9" cy="10.5" rx="1.35" ry="1.7" fill="var(--chrome-solid)" />
        <ellipse cx="15" cy="10.5" rx="1.35" ry="1.7" fill="var(--chrome-solid)" />
      </svg>
    {:else}
      <Ghost size={18} strokeWidth={1.7} />
    {/if}
  </button>
  <button
    class="r-btn"
    class:on={ui.drawer === 'settings'}
    data-id="settings"
    use:tip={{ label: 'Settings', keys: 'Alt+,', side: 'left', delay: 350 }}
    onclick={() => toggleDrawer('settings')}
    oncontextmenu={(e) => railMenu(e, 'settings')}
  >
    <Settings size={18} strokeWidth={1.7} />
  </button>
  <AccountButton />
</nav>

<style>
  .rail {
    position: relative;
    z-index: 2;
    flex: none;
    width: 52px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    padding: 2px 0 10px;
  }
  .spacer {
    flex: 1;
  }
  .r-btn {
    position: relative;
    width: 38px;
    height: 38px;
    display: grid;
    place-items: center;
    border-radius: 11px;
    color: var(--faint);
    transition:
      background var(--t-fast),
      color var(--t-fast),
      transform var(--t) var(--spring);
  }
  .r-btn:hover {
    background: var(--hover);
    color: var(--text);
  }
  .r-btn:active {
    transform: scale(0.9);
  }
  .r-btn.on {
    color: var(--text);
  }
  .r-btn.lit {
    color: var(--text);
  }
  .ghost-on {
    animation: ghostin 380ms var(--spring);
  }
  @keyframes ghostin {
    from {
      transform: scale(0.6) rotate(-10deg);
      opacity: 0.4;
    }
  }
  /* An outline that glides to the open panel's icon. */
  .ring {
    position: absolute;
    left: 7px;
    top: 0;
    width: 38px;
    height: 38px;
    border-radius: 11px;
    box-shadow:
      0 0 0 1.5px color-mix(in srgb, var(--accent) 55%, transparent) inset,
      0 0 0 3px color-mix(in srgb, var(--accent) 10%, transparent);
    opacity: 0;
    scale: 0.85;
    pointer-events: none;
    transition:
      transform 420ms var(--glide),
      opacity 220ms var(--ease),
      scale 320ms var(--glide);
  }
  .ring.on {
    opacity: 1;
    scale: 1;
  }
</style>
