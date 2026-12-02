<script>
  // A song in a list: number (or bars while it plays), cover, title and artists, album, length, and actions on hover.
  import { fade, scale } from 'svelte/transition';
  import { mus, current, go, byline, cover, fmt, isLiked, toggleLike, playNext, addToQueue, newList, addToList, mlib, removeFromList } from '../../lib/music.svelte.js';
  import { ytimg } from '../../lib/youtube.svelte.js';
  import { tip } from '../../lib/tooltip.js';
  import { Heart, Ellipsis, ListPlus, ListEnd, Plus, User, Disc3, Trash2, Play } from '@lucide/svelte';

  let { s, n = null, onplay, list = null, art = true, album = true } = $props();
  const now = $derived(current()?.id === s.id);
  const liked = $derived(isLiked(s.id));
  let menu = $state(false);
  let lists = $state(false);
  let box = $state();
  function outside(e) {
    if (menu && box && !box.contains(e.target)) (menu = false), (lists = false);
  }
  function make() {
    const name = prompt('Name the playlist', 'My playlist');
    if (name != null) newList(name, s);
    menu = false;
  }
</script>

<svelte:window onpointerdown={outside} />

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
<div class="tr" class:now class:open={menu} ondblclick={onplay} style:grid-template-columns={['34px', art && 'auto', 'minmax(0, 1.4fr)', album && 'minmax(0, 1fr)', 'auto'].filter(Boolean).join(' ')}>
  <span class="n">
    {#if now && mus.playing}
      <span class="eq"><i></i><i></i><i></i></span>
    {:else}
      <span class="num">{n ?? ''}</span>
    {/if}
    <button class="pl" onclick={onplay} aria-label="Play {s.title}"><Play size={14} fill="currentColor" /></button>
  </span>
  {#if art}
    <span class="art">{#if s.art}<img use:ytimg src={cover(s, 120)} alt="" loading="lazy" />{/if}</span>
  {/if}
  <span class="tt">
    <b>{s.title}</b>
    <span class="by">
      {#each s.artists ?? [] as a, i (i)}{#if i}, {/if}{#if a.id}<button onclick={() => go({ name: 'artist', id: a.id })}>{a.name}</button>{:else}{a.name}{/if}{/each}
    </span>
  </span>
  {#if album}
    <span class="al">{#if s.album?.id}<button onclick={() => go({ name: 'album', id: s.album.id })}>{s.album.name}</button>{:else}{s.album?.name ?? ''}{/if}</span>
  {/if}
  <span class="acts">
    <button class="lk" class:on={liked} onclick={() => toggleLike(s)} use:tip={liked ? 'Remove from Liked' : 'Like'}><Heart size={15} fill={liked ? 'currentColor' : 'none'} /></button>
    <span class="dur">{s.duration ? fmt(s.duration) : ''}</span>
    <span class="mw" bind:this={box}>
      <button class="more" onclick={() => (menu = !menu)} aria-label="More"><Ellipsis size={16} /></button>
      {#if menu}
        <div class="menu" transition:scale={{ start: 0.94, duration: 160 }}>
          {#if !lists}
            <button onclick={() => (playNext(s), (menu = false))}><ListPlus size={15} /> Play next</button>
            <button onclick={() => (addToQueue(s), (menu = false))}><ListEnd size={15} /> Add to queue</button>
            <button onclick={() => (lists = true)}><Plus size={15} /> Add to playlist</button>
            {#if s.artists?.[0]?.id}<button onclick={() => (go({ name: 'artist', id: s.artists[0].id }), (menu = false))}><User size={15} /> Go to artist</button>{/if}
            {#if s.album?.id}<button onclick={() => (go({ name: 'album', id: s.album.id }), (menu = false))}><Disc3 size={15} /> Go to album</button>{/if}
            {#if list}<button class="bad" onclick={() => (removeFromList(list, s.id), (menu = false))}><Trash2 size={15} /> Remove from this playlist</button>{/if}
          {:else}
            <button onclick={make}><Plus size={15} /> New playlist</button>
            {#each mlib.data.lists as l (l.id)}
              <button onclick={() => (addToList(l, s), (menu = false), (lists = false))}>{l.name}</button>
            {/each}
          {/if}
        </div>
      {/if}
    </span>
  </span>
</div>

<style>
  .tr {
    display: grid;
    align-items: center;
    gap: 12px;
    height: 56px;
    padding: 0 10px 0 6px;
    border-radius: 12px;
    transition: background var(--t-fast);
  }
  .tr:hover,
  .tr.open {
    background: color-mix(in srgb, var(--text) 5%, transparent);
  }
  .n {
    position: relative;
    display: grid;
    place-items: center;
    height: 100%;
    font-size: 13px;
    color: var(--faint);
    font-variant-numeric: tabular-nums;
  }
  .pl {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    color: var(--text);
    opacity: 0;
  }
  .tr:hover .pl {
    opacity: 1;
  }
  .tr:hover .num,
  .tr:hover .eq {
    opacity: 0;
  }
  .now .num,
  .now b {
    color: var(--text);
  }
  .now b {
    text-decoration: underline;
    text-decoration-color: color-mix(in srgb, var(--text) 30%, transparent);
    text-underline-offset: 4px;
  }
  .eq {
    display: flex;
    align-items: flex-end;
    gap: 2px;
    height: 13px;
  }
  .eq i {
    width: 3px;
    border-radius: 1px;
    background: var(--text);
    animation: eq 900ms ease-in-out infinite;
  }
  .eq i:nth-child(2) {
    animation-delay: -300ms;
  }
  .eq i:nth-child(3) {
    animation-delay: -600ms;
  }
  @keyframes eq {
    0%,
    100% {
      height: 30%;
    }
    50% {
      height: 100%;
    }
  }
  .art {
    width: 40px;
    height: 40px;
    border-radius: 7px;
    overflow: hidden;
    background: color-mix(in srgb, var(--text) 7%, transparent);
  }
  .art img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .tt {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }
  .tt b {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 14px;
    font-weight: 550;
  }
  .by,
  .al {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 12.5px;
    color: var(--muted);
  }
  .al {
    font-size: 13px;
  }
  .by button,
  .al button {
    color: inherit;
  }
  .by button:hover,
  .al button:hover {
    color: var(--text);
    text-decoration: underline;
  }
  .acts {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .dur {
    width: 40px;
    text-align: right;
    font-size: 13px;
    color: var(--faint);
    font-variant-numeric: tabular-nums;
  }
  .lk,
  .more {
    display: grid;
    place-items: center;
    width: 30px;
    height: 30px;
    border-radius: 50%;
    color: var(--muted);
    opacity: 0;
    transition:
      opacity var(--t-fast),
      color var(--t-fast);
  }
  .lk.on {
    opacity: 1;
    color: var(--text);
  }
  .tr:hover .lk,
  .tr:hover .more,
  .open .more {
    opacity: 1;
  }
  .lk:hover,
  .more:hover {
    color: var(--text);
    background: var(--hover);
  }
  .mw {
    position: relative;
  }
  .menu {
    position: absolute;
    right: 0;
    top: calc(100% + 4px);
    z-index: 30;
    display: flex;
    flex-direction: column;
    min-width: 210px;
    max-height: 300px;
    overflow-y: auto;
    padding: 5px;
    border-radius: 14px;
    background: var(--raised, var(--surface));
    box-shadow: 0 18px 50px -12px rgba(0, 0, 0, 0.7);
    transform-origin: top right;
  }
  .menu button {
    display: flex;
    align-items: center;
    gap: 10px;
    height: 34px;
    padding: 0 10px;
    border-radius: 9px;
    font-size: 13px;
    color: var(--text);
    text-align: left;
    white-space: nowrap;
  }
  .menu button:hover {
    background: var(--hover);
  }
  .menu .bad {
    color: #ff8f8f;
  }
</style>
