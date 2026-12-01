<script>
  import { tip } from '../lib/tooltip.js';
  import { slide } from 'svelte/transition';
  import { flip } from 'svelte/animate';
  import { settings, session, ui } from '../lib/state.svelte.js';
  import { newTab } from '../lib/tabs.svelte.js';
  import { groupMenu, tabsAreaMenu } from '../lib/menus.js';
  import { overGroup, overLoose, finish, drop } from '../lib/dnd.svelte.js';
  import Pins from './Pins.svelte';
  import TabItem from './TabItem.svelte';
  import EditDialog from './ui/EditDialog.svelte';
  import { Plus, ChevronRight } from '@lucide/svelte';

  let { floating = false } = $props();

  const loose = $derived(session.tabs.filter((t) => !t.pinId && !t.groupId));
  const groups = $derived(session.groups.map((g) => ({ g, tabs: session.tabs.filter((t) => t.groupId === g.id && !t.pinId) })));
  let renaming = $state(null);

</script>

<aside class="sidebar" class:floating class:right={settings.sidebarSide === 'right'}>
  <Pins />

  <div class="scroll" ondragover={overLoose} ondrop={finish} oncontextmenu={(e) => e.target === e.currentTarget && tabsAreaMenu(e)} role="list">
    <button class="new" onclick={() => newTab()}>
      <span class="plus"><Plus size={15} strokeWidth={2} /></span>
      <span>New tab</span>
    </button>

    {#each groups as { g, tabs } (g.id)}
      <section class="group" animate:flip={{ duration: 260 }} style:--gc={g.color}>
        <div
          class="ghead"
          class:target={drop.group === g.id}
          role="button"
          tabindex="0"
          onclick={() => (g.collapsed = !g.collapsed)}
          onkeydown={(e) => e.key === 'Enter' && (g.collapsed = !g.collapsed)}
          oncontextmenu={(e) => groupMenu(e, g, () => (renaming = g))}
          ondblclick={() => (renaming = g)}
          ondragover={(e) => overGroup(e, g.id)}
          ondrop={finish}
        >
          <span class="chev" class:open={!g.collapsed}><ChevronRight size={13} strokeWidth={2.2} /></span>
          <span class="gdot"></span>
          <span class="gname">{g.name}</span>
          <span class="gcount">{tabs.length}</span>
          <button class="gadd" use:tip={'New tab in group'} onclick={(e) => { e.stopPropagation(); newTab(undefined, { groupId: g.id }); g.collapsed = false; }}>
            <Plus size={13} strokeWidth={2} />
          </button>
        </div>
        {#if !g.collapsed}
          <div class="gtabs" transition:slide={{ duration: 220 }}>
            {#each tabs as t (t.id)}
              <div animate:flip={{ duration: 220 }}><TabItem tab={t} /></div>
            {/each}
            {#if !tabs.length}<div class="gempty">Drag tabs here</div>{/if}
          </div>
        {/if}
      </section>
    {/each}

    {#if session.groups.length && loose.length}<div class="divider"></div>{/if}


    {#each loose as t (t.id)}
      <div animate:flip={{ duration: 220 }}><TabItem tab={t} /></div>
    {/each}
  </div>


</aside>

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
  .sidebar {
    position: relative;
    height: 100%;
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 4px 8px 8px 10px;
    flex: none;
  }
  .sidebar.right {
    padding: 4px 10px 8px 8px;
  }
  .sidebar.floating {
    padding: 10px 8px 8px;
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--surface);
    box-shadow: var(--shadow);
  }
  .scroll {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    overflow-x: hidden;
    display: flex;
    flex-direction: column;
    gap: 2px;
    margin: 0 -4px;
    padding: 2px 4px 24px;
  }
  .new {
    display: flex;
    align-items: center;
    gap: 10px;
    height: 36px;
    padding: 0 10px;
    border-radius: var(--r-md);
    color: var(--muted);
    flex: none;
    transition:
      background var(--t-fast),
      color var(--t-fast);
  }
  .new:hover {
    background: var(--hover);
    color: var(--text);
  }
  .plus {
    width: 16px;
    display: grid;
    place-items: center;
  }
  .divider {
    height: 1px;
    margin: 6px 10px;
    background: var(--line);
    flex: none;
  }
  .group {
    flex: none;
  }
  .ghead {
    display: flex;
    align-items: center;
    gap: 8px;
    height: 32px;
    padding: 0 6px 0 6px;
    border-radius: var(--r-md);
    color: var(--muted);
    font-size: 12.5px;
    font-weight: 550;
    user-select: none;
    cursor: default;
    transition: background var(--t-fast);
  }
  .ghead:hover {
    background: var(--hover);
  }
  .ghead.target {
    background: var(--accent-soft);
    box-shadow: 0 0 0 1px var(--accent-ring) inset;
  }
  .chev {
    display: grid;
    color: var(--faint);
    transition: transform var(--t) var(--spring);
  }
  .chev.open {
    transform: rotate(90deg);
  }
  .gdot {
    width: 8px;
    height: 8px;
    border-radius: 3px;
    background: var(--gc);
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--gc) 20%, transparent);
  }
  .gname {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: var(--text);
  }
  .gcount {
    font-size: 11px;
    color: var(--faint);
    font-variant-numeric: tabular-nums;
  }
  .gadd {
    width: 22px;
    height: 22px;
    display: grid;
    place-items: center;
    border-radius: 6px;
    opacity: 0;
    transition: opacity var(--t-fast), background var(--t-fast);
  }
  .ghead:hover .gadd {
    opacity: 1;
  }
  .gadd:hover {
    background: var(--press);
  }
  .gtabs {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: 2px 0 4px 14px;
  }
  .gtabs::before {
    content: '';
    position: absolute;
    left: 9px;
    top: 4px;
    bottom: 8px;
    width: 1.5px;
    border-radius: 2px;
    background: color-mix(in srgb, var(--gc) 45%, transparent);
  }
  .gempty {
    height: 32px;
    display: grid;
    place-items: center;
    font-size: 12px;
    color: var(--faint);
    border: 1px dashed var(--line);
    border-radius: var(--r-md);
  }
  .scroll {
    scrollbar-width: thin;
    scrollbar-color: transparent transparent;
  }
  .scroll:hover {
    scrollbar-color: var(--press) transparent;
  }
</style>
