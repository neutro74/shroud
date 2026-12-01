<script>
  import { tip } from '../lib/tooltip.js';
  import { settings, ui } from '../lib/state.svelte.js';
  import { toggleDrawer } from '../lib/rail.js';
  import { toggleCloak } from '../lib/cloak.svelte.js';
  import { railMenu } from '../lib/menus.js';
  import { Bookmark, History, Code, Ghost, Settings } from '@lucide/svelte';

  const top = [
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
    <Ghost size={18} strokeWidth={1.7} fill={settings.cloak.enabled ? 'currentColor' : 'none'} />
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
    color: var(--accent);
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
