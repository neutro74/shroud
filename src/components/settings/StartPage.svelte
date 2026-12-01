<script>
  import { settings } from '../../lib/state.svelte.js';
  import { searchEngines, engineIcon } from '../../lib/url.js';
  import Group from '../ui/Group.svelte';
  import Row from '../ui/Row.svelte';
  import Switch from '../ui/Switch.svelte';
</script>

<Group title="Clock">
  <Row label="Show clock"><Switch bind:checked={settings.home.clock} /></Row>
  <Row label="Seconds"><Switch bind:checked={settings.home.seconds} /></Row>
  <Row label="24-hour time"><Switch bind:checked={settings.home.h24} /></Row>
  <Row label="Greeting" desc="Good morning, good evening and so on, above the date."><Switch bind:checked={settings.home.greeting} /></Row>
</Group>

<Group title="Search">
  <Row label="Search engine" stack>
    <div class="engines">
      {#each Object.entries(searchEngines) as [id, e] (id)}
        <button class="se" class:on={settings.search.engine === id} onclick={() => (settings.search.engine = id)}>
          <img src={engineIcon(id)} alt="" width="18" height="18" />
          <span>{e.name}</span>
        </button>
      {/each}
    </div>
  </Row>
  <Row label="Suggestions" desc="Fetched through your relay, never straight from your browser.">
    <Switch bind:checked={settings.search.suggestions} />
  </Row>
</Group>

<Group title="Shortcuts">
  <Row label="Show shortcuts" desc="Your pins and bookmarks under the search box."><Switch bind:checked={settings.home.shortcuts} /></Row>
</Group>

<style>
  .engines {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 6px;
  }
  .se {
    display: grid;
    justify-items: center;
    gap: 6px;
    padding: 10px 2px 8px;
    border-radius: 10px;
    font-size: 11px;
    color: var(--muted);
    box-shadow: 0 0 0 1px var(--line) inset;
    transition:
      background var(--t-fast),
      color var(--t-fast),
      box-shadow var(--t),
      transform var(--t) var(--spring);
  }
  .se:hover {
    background: var(--hover);
    color: var(--text);
  }
  .se:active {
    transform: scale(0.95);
  }
  .se.on {
    color: var(--text);
    background: var(--hover);
    box-shadow: 0 0 0 1.5px color-mix(in srgb, var(--accent) 70%, transparent) inset;
  }
  .se img {
    border-radius: 4px;
  }
</style>
