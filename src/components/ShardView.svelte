<script module>
  import { cubicInOut } from 'svelte/easing';
  import { slide } from '../lib/shards.js';
  const DURATION = 520;
  // Slides in from the side of the Shard picked, and the old one out the other way.
  export function shardSlide(node, { out = false } = {}) {
    const d = slide.dir;
    return {
      duration: DURATION,
      easing: cubicInOut,
      css: (t, u) => {
        const x = out ? -d * u * 100 : d * u * 100;
        return `transform: translateX(${x}%) scale(${1 - u * 0.04}); opacity: ${0.4 + t * 0.6};`;
      },
    };
  }
</script>

<script>
  // Every Shard except the browser, which stays mounted (and slides aside) so its pages keep running.
  import { ui } from '../lib/state.svelte.js';
  import HomeShard from './shards/Home.svelte';
  import AppsShard from './shards/Apps.svelte';
  import GamesShard from './shards/Games.svelte';
  import SettingsShard from './shards/Settings.svelte';
  import Chat from './pages/Chat.svelte';

  const VIEWS = { home: HomeShard, chat: Chat, games: GamesShard, apps: AppsShard, settings: SettingsShard };
  const View = $derived(VIEWS[ui.space]);
</script>

{#if View}
  {#key ui.space}
    <div class="shard" class:bare={ui.space === 'home'} in:shardSlide out:shardSlide={{ out: true }}>
      <View />
    </div>
  {/key}
{/if}

<style>
  .shard {
    position: absolute;
    inset: 0;
    z-index: 5;
    overflow: hidden;
    background: var(--bg);
  }
  .shard.bare {
    background: transparent;
  }
</style>
