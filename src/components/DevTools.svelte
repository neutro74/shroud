<script>
  import { onMount } from 'svelte';
  import { tip } from '../lib/tooltip.js';
  import { session, ui } from '../lib/state.svelte.js';
  import { frames } from '../lib/frames.js';
  import { Bridge, frontendUrl } from '../lib/devtools.js';
  import DrawerHeader from './ui/DrawerHeader.svelte';
  import { X, Code } from '@lucide/svelte';

  let frontend = $state();
  let target = null;
  let key = $state(0);
  let empty = $state(true);
  let bridge;

  // The inspected page is whichever document the active tab's frame holds right now; a new document
  // (navigation or tab switch) gets a fresh DevTools session.
  function check() {
    const f = frames.get(session.activeId);
    let win = null;
    try {
      const w = f?.iframe.contentWindow;
      if (w && w.location.href !== 'about:blank' && w.document.readyState !== 'loading') win = w;
    } catch {}
    empty = !win;
    if (win !== target) {
      target = win;
      if (win) key++;
    }
  }

  function onFrontendLoad() {
    if (target) bridge?.connect(target).catch((e) => console.warn('shroud: devtools', e));
  }

  onMount(() => {
    bridge = new Bridge(frontend);
    check();
    const t = setInterval(check, 400);
    return () => {
      clearInterval(t);
      bridge.destroy();
    };
  });

  $effect(() => {
    if (frontend && bridge) bridge.frontend = frontend;
  });

  $effect(() => {
    if (ui.drawer !== 'devtools') bridge?.hideHighlight();
  });

</script>

<section class="devtools">
  <DrawerHeader title="DevTools" icon={Code} keys="Alt+I" />
  {#key key}
    <iframe bind:this={frontend} title="DevTools" src={frontendUrl()} onload={onFrontendLoad} class:hidden={empty}></iframe>
  {/key}
  {#if empty}
    <div class="empty">
      <Code size={20} strokeWidth={1.6} />
      <span>Open a page in this tab to inspect it.</span>
    </div>
  {/if}
</section>

<style>
  .devtools {
    position: relative;
    flex: 1;
    min-height: 0;
    background: var(--surface);
  }
  .devtools {
    display: flex;
    flex-direction: column;
  }
  iframe {
    border-top: 1px solid var(--line) !important;
    flex: 1;
    min-height: 0;
    width: 100%;
    border: 0;
    display: block;
    background: var(--surface);
  }
  iframe.hidden {
    visibility: hidden;
  }
  .empty {
    position: absolute;
    inset: 52px 0 0;
    display: grid;
    place-content: center;
    justify-items: center;
    gap: 10px;
    color: var(--faint);
    font-size: 12.5px;
  }
</style>
