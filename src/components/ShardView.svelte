<script>
  // Every Shard except the browser, which stays mounted (and fades out of sight) so its pages keep running.
  // Shards cross-fade: the new one comes in quickly and the old one leaves slowly, so the screen never empties.
  import { fade } from 'svelte/transition';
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
    <div class="shard" class:bare={ui.space === 'home'} in:fade={{ duration: 340, easing: cubicOut }} out:fade={{ duration: 340, easing: cubicOut }}>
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
