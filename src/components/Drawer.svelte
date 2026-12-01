<script>
  import { fade, fly } from 'svelte/transition';
  import { cubicOut } from 'svelte/easing';
  import { settings, ui } from '../lib/state.svelte.js';
  import Library from './Library.svelte';
  import DevTools from './DevTools.svelte';
  import SettingsPanel from './settings/SettingsPanel.svelte';
  import Assistant from './Assistant.svelte';

  const WIDTH = { bookmarks: 320, history: 320, settings: 440, assistant: 400 };
  const width = (kind) => (kind === 'devtools' ? settings.devtoolsWidth : WIDTH[kind] ?? 320);

  // The last opened panel stays rendered while the drawer glides shut, and DevTools stays connected.
  let shown = $state(null);
  let devtoolsMounted = $state(false);
  $effect(() => {
    if (ui.drawer) shown = ui.drawer;
    if (ui.drawer === 'devtools') devtoolsMounted = true;
  });

  const open = $derived(!!ui.drawer);
  const w = $derived(open ? width(ui.drawer) : 0);

  function startResize(e) {
    if (ui.drawer !== 'devtools') return;
    e.preventDefault();
    const startX = e.clientX;
    const startW = settings.devtoolsWidth;
    const move = (ev) => (settings.devtoolsWidth = Math.max(320, Math.min(innerWidth - 420, startW - (ev.clientX - startX))));
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      document.body.classList.remove('resizing');
    };
    document.body.classList.add('resizing');
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  }
</script>

<div class="drawer" class:open style:width="{w}px" inert={!open}>
  <div class="card" style:width="{width(shown) - 8}px">
    {#if ui.drawer === 'devtools'}
      <div class="resize" onpointerdown={startResize} role="separator" aria-orientation="vertical"></div>
    {/if}
    {#if devtoolsMounted}
      <div class="pane dev" class:shown={shown === 'devtools'}><DevTools /></div>
    {/if}
    {#key shown}
      {#if shown && shown !== 'devtools'}
        <div class="pane" in:fly={{ x: 14, duration: 340, delay: 60, easing: cubicOut, opacity: 0 }} out:fade={{ duration: 120 }}>
          {#if shown === 'settings'}
            <SettingsPanel />
          {:else if shown === 'assistant'}
            <Assistant />
          {:else}
            <div class="lib"><Library kind={shown} back={false} /></div>
          {/if}
        </div>
      {/if}
    {/key}
  </div>
</div>

<style>
  .drawer {
    position: relative;
    z-index: 2;
    flex: none;
    overflow: hidden;
    display: flex;
    justify-content: flex-end;
    transition: width 440ms var(--glide);
  }
  :global(body.resizing) .drawer {
    transition: none;
  }
  /* A card like the page's, sliding in from the rail as the drawer widens. */
  .card {
    position: relative;
    flex: none;
    height: 100%;
    margin-left: 8px;
    border-radius: var(--radius);
    background: var(--surface);
    box-shadow: 0 0 0 1px var(--line);
    overflow: hidden;
    transform: translateX(24px);
    opacity: 0;
    transition:
      transform 440ms var(--glide),
      opacity 300ms var(--ease),
      width 440ms var(--glide);
  }
  .open .card {
    transform: none;
    opacity: 1;
  }
  .pane {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
  }
  /* DevTools stays mounted (its session lives in the page), so it fades and slides by class like the others. */
  .pane.dev {
    opacity: 0;
    transform: translateX(14px);
    visibility: hidden;
    transition:
      opacity 120ms var(--ease),
      transform 340ms var(--glide),
      visibility 0s linear 120ms;
  }
  .pane.dev.shown {
    opacity: 1;
    transform: none;
    visibility: visible;
    transition:
      opacity 300ms var(--ease) 60ms,
      transform 340ms var(--glide) 60ms,
      visibility 0s;
  }
  .lib {
    flex: 1;
    min-height: 0;
  }
  .resize {
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 6px;
    z-index: 5;
    cursor: col-resize;
  }
</style>
