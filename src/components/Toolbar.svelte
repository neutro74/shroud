<script>
  import { tip } from '../lib/tooltip.js';
  import { settings, ui } from '../lib/state.svelte.js';
  import Logo from './Logo.svelte';
  import NavControls from './NavControls.svelte';
  import AddressPill from './AddressPill.svelte';
  import { toolbarMenu } from '../lib/menus.js';
  import { PanelLeft } from '@lucide/svelte';

  const sidebar = $derived(settings.layout === 'sidebar');
</script>

<div class="toolbar" oncontextmenu={(e) => e.target === e.currentTarget || e.target.classList?.contains('lead') || e.target.classList?.contains('trail') ? toolbarMenu(e) : null} role="toolbar" tabindex="-1">
  <div class="lead">
    <span class="brand" aria-hidden="true"><Logo size={17} /></span>
    {#if sidebar}
      <button
        class="icon-btn"
        class:on={!settings.sidebarCollapsed}
        use:tip={{ label: settings.sidebarCollapsed ? 'Show tabs' : 'Hide tabs', keys: 'Alt+S' }}
        onclick={() => ((settings.sidebarCollapsed = !settings.sidebarCollapsed), (ui.peek = false))}
      >
        <PanelLeft size={16} strokeWidth={1.8} />
      </button>
    {/if}
    <span class="sep"></span>
    <NavControls />
  </div>

  <div class="center"><AddressPill /></div>

  <div class="trail"></div>
</div>

<style>
  .toolbar {
    position: relative;
    display: flex;
    align-items: center;
    gap: 12px;
    height: 46px;
    padding: 0 10px 0 12px;
    flex: none;
  }
  .lead,
  .trail {
    flex: 1 1 0;
    display: flex;
    align-items: center;
    gap: 2px;
    min-width: max-content;
  }
  .trail {
    justify-content: flex-end;
  }
  .brand {
    display: grid;
    place-items: center;
    width: 30px;
    height: 30px;
    color: var(--text);
  }
  .sep {
    width: 1px;
    height: 16px;
    margin: 0 6px;
    background: var(--line);
  }
  .center {
    flex: 0 1 680px;
    min-width: 0;
    display: flex;
    justify-content: center;
  }
</style>
