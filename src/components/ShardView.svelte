<script>
  // Every Shard except the browser (App.svelte keeps that one). A Shard is built the first time you open it and then
  // kept, so it stays as you left it (an open app, a call in Discord, a scrolled list). Switching fades through: the
  // one you leave fades out, then the one you open fades in.
  import { ui } from '../lib/state.svelte.js';
  import HomeShard from './shards/Home.svelte';
  import AppsShard from './shards/Apps.svelte';
  import GamesShard from './shards/Games.svelte';
  import SettingsShard from './shards/Settings.svelte';
  import MachinesShard from './shards/Machines.svelte';
  import Chat from './pages/Chat.svelte';

  const VIEWS = { home: HomeShard, chat: Chat, games: GamesShard, apps: AppsShard, vms: MachinesShard, settings: SettingsShard };
  let seen = $state({});
  // Which one is showing trails ui.space by two frames, so a Shard built just now is first drawn hidden and then
  // fades in (otherwise it would appear at once, with nothing to fade from).
  let active = $state(ui.space);
  $effect.pre(() => {
    const s = ui.space;
    if (VIEWS[s] && !seen[s]) seen[s] = true;
    let f = requestAnimationFrame(() => (f = requestAnimationFrame(() => (active = s))));
    return () => cancelAnimationFrame(f);
  });
</script>

{#each Object.entries(VIEWS) as [id, View] (id)}
  {#if seen[id]}
    <div class="shard" class:on={active === id} class:bare={id === 'home' || id === 'vms'} inert={ui.space !== id} data-shard={id}>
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
    transition:
      opacity 220ms cubic-bezier(0.4, 0, 1, 1),
      visibility 0s 220ms;
  }
  .shard.on {
    z-index: 6;
    opacity: 1;
    visibility: visible;
    transition:
      opacity 420ms cubic-bezier(0.2, 0.8, 0.2, 1) 140ms,
      visibility 0s;
  }
  .shard.bare {
    background: transparent;
  }
  @media (prefers-reduced-motion: reduce) {
    .shard,
    .shard.on {
      transition-duration: 1ms;
    }
  }
</style>
