<script>
  // An album, playlist, artist or song as a cover with its name. A play button rises on hover.
  import { go, cover, playOne, playList } from '../../lib/music.svelte.js';
  import { get, ytimg } from '../../lib/youtube.svelte.js';
  import { Play } from '@lucide/svelte';

  let { x, i = 0 } = $props();
  const round = $derived(x.kind === 'artist');
  function open() {
    if (x.kind === 'song') playOne(x);
    else go({ name: x.kind, id: x.id });
  }
  async function play(e) {
    e.stopPropagation();
    if (x.kind === 'song') return playOne(x);
    const r = await get(x.kind === 'album' ? `/music/album?id=${encodeURIComponent(x.id)}` : x.kind === 'playlist' ? `/music/playlist?id=${encodeURIComponent(x.id)}` : `/music/artist?id=${encodeURIComponent(x.id)}`);
    const tracks = r.tracks ?? r.shelves?.find((s) => s.items[0]?.kind === 'song')?.items ?? [];
    playList(tracks, 0);
  }
</script>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
<div class="tile" class:round onclick={open} style:--i={i} role="button" tabindex="0">
  <div class="art">
    {#if x.art}<img use:ytimg src={cover(x, 300)} alt="" loading="lazy" />{/if}
    <button class="go" onclick={play} aria-label="Play {x.title}"><Play size={18} fill="currentColor" /></button>
  </div>
  <b>{x.title}</b>
  <span>{x.kind === 'song' ? (x.artists ?? []).map((a) => a.name).join(', ') || x.sub : (x.sub ?? '').replace(/^(Playlist|Artist) • /, '').replaceAll(' • ', ' · ')}</span>
</div>

<style>
  .tile {
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
    padding: 10px;
    border-radius: 16px;
    cursor: pointer;
    transition: background var(--t);
    animation: rise 420ms var(--ease) both;
    animation-delay: calc(min(var(--i), 10) * 30ms);
  }
  @keyframes rise {
    from {
      opacity: 0;
      transform: translateY(8px);
    }
  }
  .tile:hover {
    background: color-mix(in srgb, var(--text) 5%, transparent);
  }
  .art {
    position: relative;
    aspect-ratio: 1;
    margin-bottom: 8px;
    border-radius: 12px;
    overflow: hidden;
    background: color-mix(in srgb, var(--text) 6%, transparent);
    box-shadow: 0 10px 30px -18px rgba(0, 0, 0, 0.8);
  }
  .round .art {
    border-radius: 50%;
  }
  .round {
    align-items: center;
    text-align: center;
  }
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .go {
    position: absolute;
    right: 8px;
    bottom: 8px;
    display: grid;
    place-items: center;
    width: 42px;
    height: 42px;
    border-radius: 50%;
    background: var(--text);
    color: var(--bg);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.45);
    opacity: 0;
    transform: translateY(8px);
    transition:
      opacity 220ms var(--ease),
      transform 260ms var(--spring);
  }
  .tile:hover .go {
    opacity: 1;
    transform: none;
  }
  .go:active {
    transform: scale(0.92);
  }
  b {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 14px;
    font-weight: 600;
  }
  span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 12.5px;
    color: var(--muted);
  }
</style>
