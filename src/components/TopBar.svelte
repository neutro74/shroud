<script>
  import { tip } from '../lib/tooltip.js';
  import { flip } from 'svelte/animate';
  import { slide } from 'svelte/transition';
  import { settings, session, ui, library } from '../lib/state.svelte.js';
  import { newTab, activeTab, navigate } from '../lib/tabs.svelte.js';
  import { groupMenu, tabsAreaMenu } from '../lib/menus.js';
  import { overGroup, overLoose, finish, drop } from '../lib/dnd.svelte.js';
  import Pins from './Pins.svelte';
  import TabItem from './TabItem.svelte';
  import EditDialog from './ui/EditDialog.svelte';
  import Favicon from './ui/Favicon.svelte';
  import { Plus } from '@lucide/svelte';

  // Groups keep their tabs together in the strip; loose tabs follow.
  const blocks = $derived([
    ...session.groups.map((g) => ({ g, tabs: session.tabs.filter((t) => t.groupId === g.id && !t.pinId) })),
    { g: null, tabs: session.tabs.filter((t) => !t.groupId && !t.pinId) },
  ]);
  let renaming = $state(null);
</script>

<div class="top">
  <div class="strip">
    <Pins row />
    {#if library.pins.length}<span class="vsep"></span>{/if}
    <div class="tabs" ondragover={overLoose} ondrop={finish} oncontextmenu={(e) => e.target === e.currentTarget && tabsAreaMenu(e)} role="tablist" tabindex="-1">
      {#each blocks as { g, tabs } (g?.id ?? 'loose')}
        {#if g}
          <button
            class="chip"
            class:target={drop.group === g.id}
            style:--gc={g.color}
            onclick={() => (g.collapsed = !g.collapsed)}
            oncontextmenu={(e) => groupMenu(e, g, () => (renaming = g))}
            ondblclick={() => (renaming = g)}
            ondragover={(e) => overGroup(e, g.id)}
            ondrop={finish}
          >
            {g.name}{#if g.collapsed}<span class="n">{tabs.length}</span>{/if}
          </button>
          {#if !g.collapsed}
            {#each tabs as t (t.id)}
              <div class="slot grouped" style:--gc={g.color} animate:flip={{ duration: 240 }}><TabItem tab={t} horizontal /></div>
            {/each}
          {/if}
        {:else}
          {#each tabs as t (t.id)}
            <div class="slot" animate:flip={{ duration: 240 }}><TabItem tab={t} horizontal /></div>
          {/each}
        {/if}
      {/each}
      <button class="icon-btn add" use:tip={{ label: 'New tab', keys: 'Alt+T' }} onclick={() => newTab()}><Plus size={16} strokeWidth={1.9} /></button>
    </div>
  </div>

</div>

{#if renaming}
  <EditDialog
    title="Rename group"
    fields={[{ key: 'name', label: 'Name', value: renaming.name }]}
    onsave={(v) => {
      renaming.name = v.name.trim() || renaming.name;
      renaming = null;
    }}
    onclose={() => (renaming = null)}
  />
{/if}

<style>
  .top {
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 8px 10px 0;
  }
  .strip {
    display: flex;
    align-items: center;
    gap: 6px;
    height: 34px;
  }
  .vsep {
    width: 1px;
    height: 18px;
    background: var(--line);
    flex: none;
  }
  .tabs {
    flex: 1;
    min-width: 0;
    height: 100%;
    display: flex;
    align-items: center;
    gap: 3px;
    overflow: hidden;
  }
  .slot {
    display: flex;
    flex: 1 1 200px;
    min-width: 44px;
    max-width: 220px;
    height: 32px;
  }
  .slot :global(.tab) {
    width: 100%;
    max-width: none;
  }
  .slot.grouped {
    position: relative;
  }
  .slot.grouped::after {
    content: '';
    position: absolute;
    left: 8px;
    right: 8px;
    bottom: -3px;
    height: 2px;
    border-radius: 2px;
    background: var(--gc);
    opacity: 0.8;
  }
  .chip {
    flex: none;
    display: flex;
    align-items: center;
    gap: 6px;
    height: 24px;
    padding: 0 10px;
    border-radius: 12px;
    font-size: 12px;
    font-weight: 600;
    color: var(--onAccent);
    background: var(--gc);
    transition: transform var(--t) var(--spring), filter var(--t-fast), box-shadow var(--t);
  }
  .chip:hover {
    filter: brightness(1.08);
  }
  .chip:active {
    transform: scale(0.94);
  }
  .chip.target {
    box-shadow: 0 0 0 3px var(--accent-ring);
  }
  .n {
    font-size: 10.5px;
    opacity: 0.75;
  }
  .add {
    flex: none;
  }
</style>
