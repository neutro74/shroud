<script>
  // Continue playing: the game you played last, in its Steam art, with the ones before it.
  import { syncedDoc } from '../../lib/account.svelte.js';
  import { GAMES, art, playUrl } from '../../lib/gamebox.js';
  import { go } from '../../lib/shards.js';
  import { Play, Gamepad2 } from '@lucide/svelte';

  let { size } = $props();
  const mine = syncedDoc('games', { fav: [], recent: [] });
  const recent = $derived((mine.data.recent ?? []).map((id) => GAMES.find((g) => g.id === id)).filter(Boolean));
  const list = $derived(recent.length ? recent : GAMES.slice(0, 4));
  const top = $derived(list[0]);
  function play(g) {
    mine.data.recent = [g.id, ...(mine.data.recent ?? []).filter((x) => x !== g.id)].slice(0, 20);
    window.open(playUrl(g), '_blank');
  }
</script>

<div class="gw {size}">
  {#key top.id}<img class="bg" src={art(top.appid, size === 's' ? 'library_600x900_2x.jpg' : 'library_hero.jpg')} alt="" />{/key}
  <div class="shade"></div>
  <button class="head" onclick={() => go('games')}><Gamepad2 size={15} strokeWidth={1.7} /> {recent.length ? 'Continue playing' : 'Games'}</button>
  <div class="foot">
    {#if size !== 's'}<img class="logo" src={art(top.appid, 'logo.png')} alt={top.title} />{/if}
    <div class="row">
      <button class="play" onclick={() => play(top)}><Play size={14} fill="currentColor" /> {size === 's' ? '' : 'Play'}</button>
      {#if size !== 's'}
        {#each list.slice(1, size === 'l' ? 5 : 3) as g (g.id)}
          <button class="mini" onclick={() => play(g)} aria-label="Play {g.title}"><img src={art(g.appid, 'library_600x900_2x.jpg')} alt="" /></button>
        {/each}
      {/if}
    </div>
  </div>
</div>

<style>
  .gw {
    position: relative;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 16px;
    color: #fff;
  }
  .bg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    animation: in 700ms var(--ease);
    transition: transform 900ms var(--ease);
  }
  .gw:hover .bg {
    transform: scale(1.04);
  }
  @keyframes in {
    from {
      opacity: 0;
    }
  }
  .shade {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(0, 0, 0, 0.45), transparent 35%, rgba(0, 0, 0, 0.75));
  }
  .head,
  .foot {
    position: relative;
  }
  .head {
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 12.5px;
    font-weight: 600;
    color: rgba(255, 255, 255, 0.85);
  }
  .logo {
    display: block;
    max-width: 60%;
    max-height: 56px;
    margin-bottom: 12px;
    object-fit: contain;
    object-position: left bottom;
    filter: brightness(0) invert(1) drop-shadow(0 4px 14px rgba(0, 0, 0, 0.6));
  }
  .row {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .play {
    display: flex;
    align-items: center;
    gap: 7px;
    height: 36px;
    padding: 0 16px;
    border-radius: 12px;
    background: #fff;
    color: #000;
    font-weight: 650;
    transition: transform 220ms var(--spring);
  }
  .s .play {
    padding: 0 12px;
  }
  .play:hover {
    transform: scale(1.05);
  }
  .mini {
    width: 30px;
    height: 44px;
    border-radius: 7px;
    overflow: hidden;
    box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.15);
    transition: transform 220ms var(--spring);
  }
  .mini:hover {
    transform: translateY(-3px);
  }
  .mini img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
</style>
