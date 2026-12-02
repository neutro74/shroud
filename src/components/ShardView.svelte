<script>
  // Every Shard except the browser, which stays mounted underneath so its pages keep running.
  import { fade, scale } from 'svelte/transition';
  import { cubicOut } from 'svelte/easing';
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
    <div class="shard" class:bare={ui.space === 'home'} in:scale={{ start: 0.985, duration: 340, easing: cubicOut, opacity: 0 }} out:fade={{ duration: 180 }}>
      <View />
    </div>
  {/key}
{/if}

<style>
  .shard {
    position: absolute;
    inset: 8px;
    z-index: 5;
    overflow: hidden;
    border-radius: calc(var(--radius) + 4px);
    background: var(--bg);
    border: 1px solid var(--line);
    box-shadow: 0 30px 80px -40px rgba(0, 0, 0, 0.8);
  }
  .shard.bare {
    inset: 0;
    border-radius: 0;
    background: transparent;
    border: 0;
    box-shadow: none;
  }
</style>
