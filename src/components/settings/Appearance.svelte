<script>
  import { tip } from '../../lib/tooltip.js';
  import { settings } from '../../lib/state.svelte.js';
  import { ACCENTS } from '../../lib/themes.js';
  import Group from '../ui/Group.svelte';
  import Row from '../ui/Row.svelte';
  import Segmented from '../ui/Segmented.svelte';
  import Slider from '../ui/Slider.svelte';
  import { Moon, Sun, Monitor, Check } from '@lucide/svelte';
</script>

<Group title="Theme">
  <Row label="Mode">
    <Segmented
      bind:value={settings.theme}
      options={[
        { value: 'dark', label: 'Dark', icon: Moon },
        { value: 'light', label: 'Light', icon: Sun },
        { value: 'system', label: 'Auto', icon: Monitor },
      ]}
    />
  </Row>
  <Row label="Accent" desc="Used for highlights, the bookmark star and focus rings." stack>
    <div class="swatches">
      {#each ACCENTS as a (a.id)}
        <button class="sw" class:mono={!a.hex} class:on={settings.accent === a.id} style:--c={a.hex ?? 'var(--text)'} onclick={() => (settings.accent = a.id)} use:tip={a.name} aria-label={a.name}>
          {#if settings.accent === a.id}<Check size={13} strokeWidth={2.6} />{/if}
        </button>
      {/each}
    </div>
  </Row>
</Group>

<Group title="Layout">
  <Row label="Tabs">
    <Segmented bind:value={settings.layout} options={[{ value: 'sidebar', label: 'Sidebar' }, { value: 'top', label: 'Top bar' }]} />
  </Row>
  <Row label="Sidebar side">
    <Segmented bind:value={settings.sidebarSide} options={[{ value: 'left', label: 'Left' }, { value: 'right', label: 'Right' }]} />
  </Row>
  <Row label="Corner radius">
    <Slider bind:value={settings.radius} min={4} max={22} step={1} format={(v) => v + 'px'} />
  </Row>
</Group>

<Group title="Feel">
  <Row label="Motion" desc="How much the interface animates.">
    <Segmented bind:value={settings.motion} options={[{ value: 'full', label: 'Full' }, { value: 'reduced', label: 'Less' }, { value: 'none', label: 'Off' }]} />
  </Row>
  <Row label="Font">
    <Segmented bind:value={settings.font} options={[{ value: 'geist', label: 'Geist' }, { value: 'system', label: 'System' }]} />
  </Row>
</Group>

<style>
  .swatches {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }
  .sw {
    width: 28px;
    height: 28px;
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: var(--c);
    color: var(--onAccent);
    box-shadow: 0 0 0 1px var(--line) inset;
    transition:
      transform var(--t) var(--spring),
      box-shadow var(--t);
  }
  .sw:not(.mono) {
    color: #fff;
  }
  .sw.mono {
    background: linear-gradient(135deg, var(--text) 50%, var(--bg) 50%);
    color: transparent;
  }
  .sw.mono.on {
    color: var(--accent);
  }
  .sw:hover {
    transform: scale(1.12);
  }
  .sw.on {
    box-shadow:
      0 0 0 2px var(--surface2),
      0 0 0 4px color-mix(in srgb, var(--c) 80%, transparent);
  }
</style>
