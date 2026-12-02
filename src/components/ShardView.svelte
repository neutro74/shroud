<script>
  // Every Shard except the browser (App.svelte keeps that one). A Shard is built the first time you open it and then
  // kept, so it stays as you left it (an open app, a call in Discord, a scrolled list). Switching fades through: the
  // one you leave sinks back and fades, then the one you open rises into place.
  import { ui } from '../lib/state.svelte.js';
  import HomeShard from './shards/Home.svelte';
  import AppsShard from './shards/Apps.svelte';
  import GamesShard from './shards/Games.svelte';
  import SettingsShard from './shards/Settings.svelte';
  import Chat from './pages/Chat.svelte';

  const VIEWS = { home: HomeShard, chat: Chat, games: GamesShard, apps: AppsShard, settings: SettingsShard };
  let seen = $state({});
  $effect.pre(() => {
    if (VIEWS[ui.space] && !seen[ui.space]) seen[ui.space] = true;
  });
</script>

{#each Object.entries(VIEWS) as [id, View] (id)}
  {#if seen[id]}
    <div class="shard" class:on={ui.space === id} class:bare={id === 'home'} inert={ui.space !== id} data-shard={id}>
      <View />
    </div>
  {/if}
{/each}

<style>
  .shard {
    position: absolute;
    inset: 0;
    z-index: 5;
    overflow: hidden;
    background: var(--bg);
    opacity: 0;
    visibility: hidden;
    transform: scale(0.982);
    transition:
      opacity 200ms cubic-bezier(0.4, 0, 1, 1),
      transform 240ms cubic-bezier(0.4, 0, 1, 1),
      visibility 0s 240ms;
  }
  .shard.on {
    z-index: 6;
    opacity: 1;
    visibility: visible;
    transform: none;
    transition:
      opacity 380ms cubic-bezier(0.2, 0.8, 0.2, 1) 160ms,
      transform 520ms cubic-bezier(0.2, 0.8, 0.2, 1) 160ms,
      visibility 0s;
  }
  .shard.bare {
    background: transparent;
  }
  @media (prefers-reduced-motion: reduce) {
    .shard,
    .shard.on {
      transform: none;
      transition-duration: 1ms;
    }
  }
</style>
