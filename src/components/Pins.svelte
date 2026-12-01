<script>
  import { tip } from '../lib/tooltip.js';
  import { flip } from 'svelte/animate';
  import { scale } from 'svelte/transition';
  import { library, session, ui, live } from '../lib/state.svelte.js';
  import { openPin } from '../lib/tabs.svelte.js';
  import { pinMenu } from '../lib/menus.js';
  import { overPins, finish, drop } from '../lib/dnd.svelte.js';
  import { hostOf } from '../lib/url.js';
  import Favicon from './ui/Favicon.svelte';
  import EditDialog from './ui/EditDialog.svelte';

  let { row = false } = $props();
  let editing = $state(null);

  function tabFor(pin) {
    return session.tabs.find((t) => t.pinId === pin.id);
  }
</script>

{#if library.pins.length || ui.dragging}
  <div
    class="pins"
    class:row
    class:target={drop.where === 'pin'}
    class:empty={!library.pins.length}
    ondragover={overPins}
    ondrop={finish}
    role="list"
  >
    {#each library.pins as pin (pin.id)}
      {@const t = tabFor(pin)}
      <button
        class="pin"
        data-morph="pin:{pin.id}"
        class:open={!!t}
        class:active={t && session.activeId === t.id}
        class:loading={t && live[t.id]?.loading}
        use:tip={pin.title || pin.url}
        onclick={() => openPin(pin)}
        oncontextmenu={(e) => pinMenu(e, pin, () => (editing = pin))}
        animate:flip={{ duration: 280 }}
        in:scale={{ start: 0.6, duration: 260 }}
      >
        <span class="ic" data-icon><Favicon url={pin.url} size={row ? 16 : 18} /></span>
      </button>
    {/each}
    {#if !library.pins.length}
      <span class="hint">Drop here to pin</span>
    {/if}
  </div>
{/if}

{#if editing}
  <EditDialog
    title="Edit pin"
    fields={[
      { key: 'title', label: 'Name', value: editing.title || hostOf(editing.url) },
      { key: 'url', label: 'URL', value: editing.url },
    ]}
    onsave={(v) => {
      editing.title = v.title;
      editing.url = v.url;
      editing = null;
    }}
    onclose={() => (editing = null)}
  />
{/if}

<style>
  .pins {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(52px, 1fr));
    gap: 6px;
    padding: 2px;
    border-radius: var(--r-md);
    transition:
      background var(--t),
      box-shadow var(--t);
  }
  .pins.row {
    display: flex;
    gap: 4px;
    padding: 0;
  }
  .pins.target {
    background: var(--accent-soft);
    box-shadow: 0 0 0 1px var(--accent-ring) inset;
  }
  .pins.empty {
    min-height: 44px;
    display: grid;
    place-items: center;
    border: 1px dashed var(--line);
  }
  .hint {
    font-size: 12px;
    color: var(--faint);
  }
  .ic {
    display: grid;
    place-items: center;
  }
  .pin {
    position: relative;
    height: 44px;
    display: grid;
    place-items: center;
    border-radius: var(--r-md);
    background: var(--hover);
    transition:
      background var(--t-fast),
      transform var(--t) var(--spring),
      box-shadow var(--t);
  }
  .row .pin {
    width: 32px;
    height: 32px;
    border-radius: var(--r-sm);
    background: transparent;
  }
  .pin:hover {
    background: var(--press);
    transform: translateY(-1px);
  }
  .pin:active {
    transform: scale(0.92);
  }
  .pin.open::after {
    content: '';
    position: absolute;
    bottom: 4px;
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: var(--faint);
    transition: all var(--t) var(--spring);
  }
  .row .pin.open::after {
    bottom: 1px;
    width: 3px;
    height: 3px;
  }
  .pin.active {
    background: var(--surface);
    box-shadow: 0 0 0 1px var(--line), 0 1px 3px rgba(0, 0, 0, 0.18);
  }
  .pin.active::after {
    background: var(--accent);
    width: 12px;
    border-radius: 2px;
  }
  .pin.loading::after {
    animation: blink 0.8s ease-in-out infinite;
    background: var(--accent);
  }
  @keyframes blink {
    50% {
      opacity: 0.2;
    }
  }
</style>
