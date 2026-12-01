<script>
  import { setContext, onMount, tick } from 'svelte';
  import { tip } from '../../lib/tooltip.js';
  import { ui } from '../../lib/state.svelte.js';
  import { Search, X, Settings } from '@lucide/svelte';
  import DrawerHeader from '../ui/DrawerHeader.svelte';
  import Appearance from './Appearance.svelte';
  import Backdrop from './Backdrop.svelte';
  import StartPage from './StartPage.svelte';
  import Tabs from './Tabs.svelte';
  import Engine from './Engine.svelte';
  import AssistantSettings from './AssistantSettings.svelte';
  import Cloak from './Cloak.svelte';
  import Data from './Data.svelte';
  import Shortcuts from './Shortcuts.svelte';
  import About from './About.svelte';

  const sections = [
    { id: 'appearance', label: 'Appearance', comp: Appearance },
    { id: 'background', label: 'Background', comp: Backdrop },
    { id: 'start', label: 'Start page', comp: StartPage },
    { id: 'tabs', label: 'Tabs', comp: Tabs },
    { id: 'engine', label: 'Engine', comp: Engine },
    { id: 'assistant', label: 'Assistant', comp: AssistantSettings },
    { id: 'cloak', label: 'Cloaking', comp: Cloak },
    { id: 'data', label: 'Data', comp: Data },
    { id: 'shortcuts', label: 'Shortcuts', comp: Shortcuts },
    { id: 'about', label: 'About', comp: About },
  ];

  const filter = $state({ q: '' });
  setContext('settings-filter', filter);

  let scroller = $state();
  let chips = $state();
  let current = $state('appearance');
  let mark = $state({ x: 0, w: 0 });

  function jump(id) {
    const el = scroller?.querySelector(`[data-section="${id}"]`);
    if (el) scroller.scrollTo({ top: el.offsetTop - 8, behavior: 'smooth' });
  }

  // Highlights the chip for the section at the top of the scroll area.
  function spy() {
    if (!scroller) return;
    let best = sections[0].id;
    for (const s of sections) {
      const el = scroller.querySelector(`[data-section="${s.id}"]`);
      if (el && el.offsetTop - scroller.scrollTop < 80 && el.offsetHeight) best = s.id;
    }
    current = best;
  }

  $effect(() => {
    current;
    const c = chips?.querySelector(`[data-chip="${current}"]`);
    if (c) {
      mark = { x: c.offsetLeft, w: c.offsetWidth };
      c.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
    }
  });

  $effect(() => {
    const id = ui.settingsJump;
    if (!id) return;
    ui.settingsJump = null;
    tick().then(() => jump(id));
  });

  onMount(() => spy());
</script>

<div class="panel">
  <DrawerHeader title="Settings" icon={Settings} keys="Alt+," />
  <label class="search">
    <Search size={14} strokeWidth={1.9} />
    <input bind:value={filter.q} placeholder="Search settings" spellcheck="false" />
    {#if filter.q}<button class="clear" onclick={() => (filter.q = '')} aria-label="Clear"><X size={12} /></button>{/if}
  </label>
  {#if !filter.q}
    <div class="chips" bind:this={chips}>
      <span class="chipmark" style:transform="translateX({mark.x}px)" style:width="{mark.w}px"></span>
      {#each sections as s (s.id)}
        <button class="chip" class:on={current === s.id} data-chip={s.id} onclick={() => jump(s.id)}>{s.label}</button>
      {/each}
    </div>
  {/if}

  <div class="scroll" bind:this={scroller} onscroll={spy}>
    {#each sections as s (s.id)}
      <section data-section={s.id}>
        <h3>{s.label}</h3>
        <s.comp />
      </section>
    {/each}
    <div class="end"></div>
  </div>
</div>

<style>
  .panel {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
  }
  .search {
    display: flex;
    align-items: center;
    gap: 8px;
    height: 34px;
    margin: 0 14px 4px;
    padding: 0 10px 0 11px;
    border-radius: 10px;
    background: var(--hover);
    color: var(--faint);
    transition:
      background var(--t-fast),
      box-shadow var(--t-fast);
  }
  .search:focus-within {
    background: var(--surface2);
    box-shadow: 0 0 0 1px color-mix(in srgb, var(--text) 20%, transparent);
  }
  .search input {
    flex: 1;
    min-width: 0;
    background: none;
    border: 0;
    outline: none;
    font-size: 13px;
  }
  .clear {
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: var(--press);
    color: var(--muted);
  }
  .chips {
    position: relative;
    display: flex;
    gap: 2px;
    margin: 6px 0 0;
    padding: 0 14px 8px;
    overflow-x: auto;
    scrollbar-width: none;
    border-bottom: 1px solid var(--line);
    flex: none;
  }
  .chips::-webkit-scrollbar {
    display: none;
  }
  .chipmark {
    position: absolute;
    left: 0;
    top: 0;
    height: 28px;
    border-radius: 8px;
    background: var(--press);
    transition:
      transform 360ms var(--glide),
      width 360ms var(--glide);
  }
  .chip {
    position: relative;
    flex: none;
    height: 28px;
    padding: 0 10px;
    border-radius: 8px;
    font-size: 12.5px;
    color: var(--muted);
    transition: color var(--t-fast);
  }
  .chip:hover,
  .chip.on {
    color: var(--text);
  }
  .scroll {
    position: relative;
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 4px 14px 0;
  }
  section {
    padding-top: 14px;
  }
  section:not(:has(:global(.row:not(.hidden)))) {
    display: none;
  }
  h3 {
    margin: 4px 4px 0;
    font-size: 14px;
    font-weight: 650;
  }
  .end {
    height: 40vh;
  }
</style>
