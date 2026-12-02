<script>
  // Music: YouTube Music's catalogue with Veil's own player. Home (what you played, radio from it, what's new), search,
  // albums, artists and playlists, your Liked songs and playlists, the queue and lyrics beside, and a now-playing view.
  // It keeps playing when you leave the app.
  import { fade, fly } from 'svelte/transition';
  import { cubicOut } from 'svelte/easing';
  import { mus, mlib, current, go, goBack, playList, playOne, byline, cover, fmt, jump, removeAt, newList, deleteList } from '../../lib/music.svelte.js';
  import { get, ytimg } from '../../lib/youtube.svelte.js';
  import { tip } from '../../lib/tooltip.js';
  import { account } from '../../lib/account.svelte.js';
  import Track from '../music/Track.svelte';
  import Tile from '../music/Tile.svelte';
  import PlayerBar from '../music/PlayerBar.svelte';
  import { House, Search, Heart, ListMusic, Plus, ChevronLeft, Play, Shuffle, X, Trash2, Pencil, Radio, Music2, ChevronDown } from '@lucide/svelte';

  const v = $derived(mus.view);
  let q = $state('');
  let sugg = $state([]);
  let focused = $state(false);
  let type = $state('all');

  // Each view's data, fetched when the view changes.
  let got = $state(null);
  const data = $derived(got?.view === v && got?.type === type ? got.r : null);
  let err = $state('');
  let loading = $state(false);
  $effect(() => {
    const view = v;
    const t = type;
    err = '';
    const path =
      view.name === 'home' ? '/music/home'
      : view.name === 'search' ? `/music/search?q=${encodeURIComponent(view.q)}${t !== 'all' ? `&type=${t}` : ''}`
      : view.name === 'album' ? `/music/album?id=${encodeURIComponent(view.id)}`
      : view.name === 'playlist' ? `/music/playlist?id=${encodeURIComponent(view.id)}`
      : view.name === 'artist' ? `/music/artist?id=${encodeURIComponent(view.id)}`
      : null;
    if (!path) return;
    loading = true;
    get(path)
      .then((r) => view === mus.view && (got = { view, type: t, r }))
      .catch((e) => view === mus.view && (err = e.message))
      .finally(() => (loading = false));
  });

  // Radio from what you played last, for Home.
  let radio = $state(null);
  const seed = $derived(mlib.data.recent[0]);
  $effect(() => {
    if (!seed) return;
    get(`/music/next?id=${seed.id}`).then((r) => (radio = r.tracks.slice(0, 12))).catch(() => {});
  });

  $effect(() => {
    const text = q.trim();
    if (!text || !focused) return void (sugg = []);
    const t = setTimeout(() => get(`/music/suggest?q=${encodeURIComponent(text)}`).then((r) => q.trim() === text && (sugg = r.items)).catch(() => {}), 160);
    return () => clearTimeout(t);
  });
  function search(text = q) {
    text = text.trim();
    if (!text) return;
    q = text;
    sugg = [];
    focused = false;
    document.activeElement?.blur?.();
    go({ name: 'search', q: text });
  }

  const list = $derived(v.name === 'list' ? mlib.data.lists.find((l) => l.id === v.id) : null);
  const hello = $derived.by(() => {
    const h = new Date().getHours();
    return h < 5 ? 'Late night' : h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
  });
  function makeList() {
    const name = prompt('Name the playlist', 'My playlist');
    if (name == null) return;
    const l = newList(name);
    go({ name: 'list', id: l.id });
  }
  function rename(l) {
    const name = prompt('Rename the playlist', l.name);
    if (name?.trim()) l.name = name.trim().slice(0, 80);
  }

  // Lyrics for what's playing, when that panel is open.
  let lyrics = $state(null);
  const nowId = $derived(current()?.id);
  $effect(() => {
    const id = nowId;
    if (!id || (mus.panel !== 'lyrics' && !mus.full)) return;
    lyrics = 'loading';
    get(`/music/lyrics?id=${id}`).then((r) => id === nowId && (lyrics = r)).catch(() => (lyrics = { text: null }));
  });
  const totalOf = (tracks) => {
    const m = Math.round(tracks.reduce((n, s) => n + (s.duration || 0), 0) / 60);
    return m >= 60 ? `${Math.floor(m / 60)} hr ${m % 60} min` : `${m} min`;
  };
</script>

<div class="mu" class:panel={mus.panel}>
  <nav>
    <div class="brand"><Music2 size={20} strokeWidth={1.8} /> Music</div>
    <button class:on={v.name === 'home'} onclick={() => go({ name: 'home' })}><House size={18} /> Home</button>
    <button class:on={v.name === 'search'} onclick={() => document.querySelector('.mu-search input')?.focus()}><Search size={18} /> Search</button>
    <button class:on={v.name === 'liked'} onclick={() => go({ name: 'liked' })}><Heart size={18} /> Liked songs</button>
    <div class="lists">
      <div class="lh"><span>Playlists</span><button onclick={makeList} use:tip={'New playlist'}><Plus size={15} /></button></div>
      {#each mlib.data.lists as l (l.id)}
        <button class="pl" class:on={v.name === 'list' && v.id === l.id} onclick={() => go({ name: 'list', id: l.id })}><ListMusic size={16} /><span>{l.name}</span></button>
      {:else}
        <p class="empty">Make a playlist to keep songs together.</p>
      {/each}
    </div>
  </nav>

  <main class="mu-main">
    <div class="top">
      {#if mus.back.length}<button class="back" onclick={goBack} use:tip={'Back'} transition:fade={{ duration: 120 }}><ChevronLeft size={18} /></button>{/if}
      <form class="mu-search" onsubmit={(e) => (e.preventDefault(), search())}>
        <Search size={17} />
        <input bind:value={q} placeholder="Songs, artists, albums" onfocus={() => (focused = true)} onblur={() => setTimeout(() => (focused = false), 150)} />
        {#if q}<button type="button" onclick={() => ((q = ''), (sugg = []))} aria-label="Clear"><X size={15} /></button>{/if}
        {#if sugg.length && focused}
          <div class="sugg" transition:fly={{ y: -4, duration: 160 }}>
            {#each sugg as s (s)}<button type="button" onmousedown={() => search(s)}><Search size={14} />{s}</button>{/each}
          </div>
        {/if}
      </form>
    </div>

    {#key v}
      <div class="view" in:fly={{ y: 8, duration: 300, easing: cubicOut }}>
        {#if err}
          <div class="msg">{err}</div>
        {:else if v.name === 'home'}
          <h1>{hello}{account.user ? `, ${account.user.display}` : ''}</h1>
          {#if mlib.data.recent.length}
            <div class="quick">
              {#each mlib.data.recent.slice(0, 8) as s, i (s.id)}
                <button class="qk" style:--i={i} onclick={() => playList(mlib.data.recent, i)}>
                  <img use:ytimg src={cover(s, 120)} alt="" />
                  <span>{s.title}</span>
                  <i class="qp"><Play size={14} fill="currentColor" /></i>
                </button>
              {/each}
            </div>
          {/if}
          {#if radio?.length && seed}
            <section>
              <div class="sh"><h2>Because you played {seed.title}</h2><button class="pill" onclick={() => playList([seed, ...radio], 0)}><Radio size={14} /> Play radio</button></div>
              <div class="row">{#each radio as x, i (x.id)}<Tile {x} {i} />{/each}</div>
            </section>
          {/if}
          {#if data}
            {#each data.shelves as sh (sh.title)}
              <section>
                <div class="sh"><h2>{sh.title}</h2></div>
                {#if sh.items[0]?.kind === 'song' && sh.items[0]?.duration}
                  <div class="songs">{#each sh.items.slice(0, 8) as s, i (s.id)}<Track {s} n={i + 1} onplay={() => playList(sh.items, i)} />{/each}</div>
                {:else}
                  <div class="row">{#each sh.items as x, i (x.kind + x.id)}<Tile {x} {i} />{/each}</div>
                {/if}
              </section>
            {/each}
          {:else if loading}
            <div class="skel">{#each Array(6) as _, i (i)}<div style:--i={i}></div>{/each}</div>
          {/if}
        {:else if v.name === 'search'}
          <div class="chips">
            {#each [['all', 'All'], ['song', 'Songs'], ['album', 'Albums'], ['artist', 'Artists'], ['playlist', 'Playlists']] as [k, label] (k)}
              <button class:on={type === k} onclick={() => (type = k)}>{label}</button>
            {/each}
          </div>
          {#if !data}
            <div class="skel list">{#each Array(8) as _, i (i)}<div style:--i={i}></div>{/each}</div>
          {:else if data.items}
            {#if type === 'song'}
              <div class="songs">{#each data.items as s, i (s.id)}<Track {s} n={i + 1} onplay={() => playList(data.items, i)} />{/each}</div>
            {:else}
              <div class="grid">{#each data.items as x, i (x.kind + x.id)}<Tile {x} {i} />{/each}</div>
            {/if}
          {:else}
            {#if data.artists.length}
              <section><div class="sh"><h2>Artists</h2></div><div class="row">{#each data.artists as x, i (x.id)}<Tile {x} {i} />{/each}</div></section>
            {/if}
            <section>
              <div class="sh"><h2>Songs</h2>{#if data.songs.length}<button class="pill" onclick={() => playList(data.songs, 0)}><Play size={13} fill="currentColor" /> Play all</button>{/if}</div>
              <div class="songs">{#each data.songs.slice(0, 10) as s, i (s.id)}<Track {s} n={i + 1} onplay={() => playList(data.songs, i)} />{:else}<p class="msg">No songs for that.</p>{/each}</div>
            </section>
            {#if data.albums.length}<section><div class="sh"><h2>Albums</h2></div><div class="row">{#each data.albums as x, i (x.id)}<Tile {x} {i} />{/each}</div></section>{/if}
            {#if data.playlists.length}<section><div class="sh"><h2>Playlists</h2></div><div class="row">{#each data.playlists as x, i (x.id)}<Tile {x} {i} />{/each}</div></section>{/if}
          {/if}
        {:else if v.name === 'album' || v.name === 'playlist'}
          {#if data}
            {@const h = data.album ?? data.playlist}
            <header class="hero">
              <div class="cov">{#if h.art}<img use:ytimg src={cover(h, 400)} alt="" />{/if}</div>
              <div class="hx">
                <em>{v.name === 'album' ? (h.sub?.split(' • ')[0] ?? 'Album') : 'Playlist'}</em>
                <h1>{h.title}</h1>
                <p>
                  {#if data.album}{#each h.artists as a, i (i)}{#if i}, {/if}{#if a.id}<button onclick={() => go({ name: 'artist', id: a.id })}>{a.name}</button>{:else}{a.name}{/if}{/each} · {h.sub?.split(' • ').slice(1).join(' · ')}{:else}{h.sub}{/if}
                  · {data.tracks.length} {data.tracks.length === 1 ? 'song' : 'songs'}, {totalOf(data.tracks)}
                </p>
                <div class="hb">
                  <button class="play" onclick={() => playList(data.tracks, 0)}><Play size={18} fill="currentColor" /> Play</button>
                  <button class="pill" onclick={() => playList(data.tracks, 0, { shuffle: true })}><Shuffle size={15} /> Shuffle</button>
                </div>
              </div>
            </header>
            <div class="songs">{#each data.tracks as s, i (s.id + i)}<Track {s} n={i + 1} art={v.name !== 'album'} album={v.name !== 'album'} onplay={() => playList(data.tracks, i)} />{/each}</div>
            {#if data.album?.about}<p class="about">{data.album.about}</p>{/if}
          {:else}
            <div class="skel hero-s"></div>
          {/if}
        {:else if v.name === 'artist'}
          {#if data}
            {@const songs = data.shelves.find((s) => s.items[0]?.kind === 'song')?.items ?? []}
            <header class="ahero">
              {#if data.artist.art}<img class="bg" use:ytimg src={cover(data.artist, 400)} alt="" />{/if}
              <div class="aimg">{#if data.artist.art}<img use:ytimg src={cover(data.artist, 400)} alt="" />{/if}</div>
              <div class="hx">
                <em>Artist</em>
                <h1>{data.artist.name}</h1>
                <div class="hb">
                  <button class="play" onclick={() => playList(songs, 0)} disabled={!songs.length}><Play size={18} fill="currentColor" /> Play</button>
                  {#if songs[0]}<button class="pill" onclick={() => get(`/music/next?id=${songs[0].id}`).then((r) => playList([songs[0], ...r.tracks], 0))}><Radio size={14} /> Radio</button>{/if}
                </div>
              </div>
            </header>
            {#each data.shelves as sh (sh.title)}
              <section>
                <div class="sh"><h2>{sh.title}</h2></div>
                {#if sh.items[0]?.kind === 'song' && sh.items[0]?.duration}
                  <div class="songs">{#each sh.items as s, i (s.id)}<Track {s} n={i + 1} onplay={() => playList(sh.items, i)} />{/each}</div>
                {:else}
                  <div class="row">{#each sh.items as x, i (x.kind + x.id)}<Tile {x} {i} />{/each}</div>
                {/if}
              </section>
            {/each}
            {#if data.artist.about}<p class="about">{data.artist.about}</p>{/if}
          {:else}
            <div class="skel hero-s"></div>
          {/if}
        {:else if v.name === 'liked'}
          <header class="hero">
            <div class="cov liked"><Heart size={64} fill="currentColor" /></div>
            <div class="hx">
              <em>Playlist</em>
              <h1>Liked songs</h1>
              <p>{mlib.data.liked.length} {mlib.data.liked.length === 1 ? 'song' : 'songs'}{mlib.data.liked.length ? `, ${totalOf(mlib.data.liked)}` : ''}</p>
              {#if mlib.data.liked.length}
                <div class="hb">
                  <button class="play" onclick={() => playList(mlib.data.liked, 0)}><Play size={18} fill="currentColor" /> Play</button>
                  <button class="pill" onclick={() => playList(mlib.data.liked, 0, { shuffle: true })}><Shuffle size={15} /> Shuffle</button>
                </div>
              {/if}
            </div>
          </header>
          <div class="songs">{#each mlib.data.liked as s, i (s.id)}<Track {s} n={i + 1} onplay={() => playList(mlib.data.liked, i)} />{:else}<p class="msg">Songs you like (the heart) show up here.</p>{/each}</div>
        {:else if v.name === 'list'}
          {#if list}
            <header class="hero">
              <div class="cov mosaic">
                {#each list.tracks.slice(0, 4) as s (s.id)}<img use:ytimg src={cover(s, 200)} alt="" />{:else}<ListMusic size={56} />{/each}
              </div>
              <div class="hx">
                <em>Your playlist</em>
                <h1>{list.name}</h1>
                <p>{list.tracks.length} {list.tracks.length === 1 ? 'song' : 'songs'}{list.tracks.length ? `, ${totalOf(list.tracks)}` : ''}</p>
                <div class="hb">
                  {#if list.tracks.length}
                    <button class="play" onclick={() => playList(list.tracks, 0)}><Play size={18} fill="currentColor" /> Play</button>
                    <button class="pill" onclick={() => playList(list.tracks, 0, { shuffle: true })}><Shuffle size={15} /> Shuffle</button>
                  {/if}
                  <button class="pill" onclick={() => rename(list)} use:tip={'Rename'}><Pencil size={14} /></button>
                  <button class="pill" onclick={() => confirm(`Delete ${list.name}?`) && (deleteList(list.id), go({ name: 'home' }))} use:tip={'Delete playlist'}><Trash2 size={14} /></button>
                </div>
              </div>
            </header>
            <div class="songs">{#each list.tracks as s, i (s.id)}<Track {s} n={i + 1} {list} onplay={() => playList(list.tracks, i)} />{:else}<p class="msg">Add songs from their ⋯ menu.</p>{/each}</div>
          {:else}
            <div class="msg">That playlist is gone.</div>
          {/if}
        {/if}
      </div>
    {/key}
  </main>

  {#if mus.panel}
    <aside transition:fly={{ x: 30, duration: 300, easing: cubicOut }}>
      <div class="ah">
        <div class="tabs">
          <button class:on={mus.panel === 'queue'} onclick={() => (mus.panel = 'queue')}>Up next</button>
          <button class:on={mus.panel === 'lyrics'} onclick={() => (mus.panel = 'lyrics')}>Lyrics</button>
        </div>
        <button class="x" onclick={() => (mus.panel = null)} aria-label="Close"><X size={16} /></button>
      </div>
      {#if mus.panel === 'queue'}
        <div class="q">
          {#if current()}
            <h4>Now playing</h4>
            <div class="qi now"><img use:ytimg src={cover(current(), 120)} alt="" /><span><b>{current().title}</b><em>{byline(current())}</em></span></div>
            <h4>Next {mus.radio ? '· radio continues after' : ''}</h4>
            {#each mus.queue as s, i (s.id + ':' + i)}
              {#if i > mus.index}
                <div class="qi">
                  <button class="qb" onclick={() => jump(i)}><img use:ytimg src={cover(s, 120)} alt="" loading="lazy" /><span><b>{s.title}</b><em>{byline(s)}</em></span></button>
                  <button class="rm" onclick={() => removeAt(i)} aria-label="Remove"><X size={14} /></button>
                </div>
              {/if}
            {/each}
            <label class="rad"><input type="checkbox" bind:checked={mus.radio} /> Keep playing similar songs</label>
          {:else}
            <p class="msg">Nothing's playing.</p>
          {/if}
        </div>
      {:else}
        <div class="ly">
          {#if !current()}<p class="msg">Play a song to see its words.</p>
          {:else if lyrics === 'loading'}<div class="skel list">{#each Array(6) as _, i (i)}<div style:--i={i}></div>{/each}</div>
          {:else if lyrics?.text}<p class="words">{lyrics.text}</p>{#if lyrics.source}<em class="src">{lyrics.source}</em>{/if}
          {:else}<p class="msg">No lyrics for this one.</p>{/if}
        </div>
      {/if}
    </aside>
  {/if}

  {#if mus.full && current()}
    {@const s = current()}
    <div class="full" transition:fly={{ y: 40, duration: 380, easing: cubicOut }}>
      {#key s.id}<img class="bg" src={cover(s, 120)} alt="" in:fade={{ duration: 600 }} />{/key}
      <button class="down" onclick={() => (mus.full = false)} use:tip={'Close'}><ChevronDown size={22} /></button>
      <div class="fl">
        {#key s.id}<img class="big" use:ytimg src={cover(s, 640)} alt="" in:fade={{ duration: 400 }} />{/key}
        <h2>{s.title}</h2>
        <p>{byline(s)}{s.album?.name ? ` · ${s.album.name}` : ''}</p>
      </div>
      <div class="fr">
        {#if lyrics?.text}<p class="words">{lyrics.text}</p>{:else if lyrics === 'loading'}<p class="msg">Finding the words…</p>{:else}<p class="msg">No lyrics for this one.</p>{/if}
      </div>
    </div>
  {/if}

  <div class="bar"><PlayerBar /></div>
</div>

<style>
  .mu {
    position: absolute;
    inset: 0;
    display: grid;
    grid-template-columns: 240px minmax(0, 1fr);
    grid-template-rows: minmax(0, 1fr) auto;
    background: var(--bg);
  }
  .mu.panel {
    grid-template-columns: 240px minmax(0, 1fr) 330px;
  }
  nav {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-height: 0;
    padding: 22px 14px;
    background: color-mix(in srgb, var(--text) 2.5%, transparent);
  }
  .brand {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 0 10px 18px;
    font-size: 19px;
    font-weight: 700;
    letter-spacing: -0.01em;
  }
  nav > button,
  .pl {
    display: flex;
    align-items: center;
    gap: 13px;
    height: 42px;
    padding: 0 12px;
    border-radius: 12px;
    color: var(--muted);
    font-size: 14px;
    font-weight: 550;
    text-align: left;
    transition:
      background var(--t-fast),
      color var(--t-fast);
  }
  nav > button:hover,
  .pl:hover {
    color: var(--text);
    background: var(--hover);
  }
  nav > button.on,
  .pl.on {
    color: var(--text);
    background: color-mix(in srgb, var(--text) 8%, transparent);
  }
  .lists {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-height: 0;
    margin-top: 18px;
    overflow-y: auto;
  }
  .lh {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 6px 6px 12px;
    font-size: 12px;
    font-weight: 600;
    color: var(--faint);
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }
  .lh button {
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    border-radius: 8px;
    color: var(--muted);
  }
  .lh button:hover {
    background: var(--hover);
    color: var(--text);
  }
  .pl {
    height: 38px;
    font-weight: 500;
  }
  .pl span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .empty {
    margin: 4px 12px;
    font-size: 12.5px;
    color: var(--faint);
    line-height: 1.5;
  }
  main {
    min-height: 0;
    overflow-y: auto;
    padding: 0 32px 40px;
  }
  .top {
    position: sticky;
    top: 0;
    z-index: 5;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 18px 0 14px;
    background: linear-gradient(var(--bg) 70%, transparent);
  }
  .back {
    display: grid;
    place-items: center;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: color-mix(in srgb, var(--text) 6%, transparent);
    color: var(--muted);
  }
  .back:hover {
    color: var(--text);
  }
  .mu-search {
    position: relative;
    display: flex;
    align-items: center;
    gap: 10px;
    width: min(480px, 100%);
    height: 44px;
    padding: 0 12px 0 16px;
    border-radius: 22px;
    background: color-mix(in srgb, var(--text) 6%, transparent);
    color: var(--faint);
    transition: box-shadow var(--t);
  }
  .mu-search:focus-within {
    box-shadow: 0 0 0 1px color-mix(in srgb, var(--text) 18%, transparent);
  }
  .mu-search input {
    flex: 1;
    min-width: 0;
    border: 0;
    outline: none;
    background: none;
    color: var(--text);
    font: 14.5px var(--font);
  }
  .mu-search > button {
    display: grid;
    color: var(--muted);
  }
  .sugg {
    position: absolute;
    left: 0;
    right: 0;
    top: calc(100% + 6px);
    display: flex;
    flex-direction: column;
    padding: 6px;
    border-radius: 16px;
    background: var(--raised, var(--surface));
    box-shadow: 0 18px 50px -12px rgba(0, 0, 0, 0.7);
  }
  .sugg button {
    display: flex;
    align-items: center;
    gap: 12px;
    height: 38px;
    padding: 0 12px;
    border-radius: 10px;
    color: var(--text);
    font-size: 14px;
    text-align: left;
  }
  .sugg button:hover {
    background: var(--hover);
  }
  h1 {
    margin: 10px 0 22px;
    font-size: 30px;
    font-weight: 750;
    letter-spacing: -0.025em;
  }
  section {
    margin-top: 30px;
  }
  .sh {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 8px;
  }
  h2 {
    margin: 0;
    font-size: 20px;
    font-weight: 700;
    letter-spacing: -0.015em;
  }
  .row {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: minmax(160px, 186px);
    gap: 4px;
    margin: 0 -10px;
    overflow-x: auto;
    scrollbar-width: none;
    scroll-snap-type: x proximity;
  }
  .row > :global(*) {
    scroll-snap-align: start;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
    gap: 4px;
    margin: 0 -10px;
  }
  .songs {
    display: flex;
    flex-direction: column;
  }
  .quick {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 10px;
  }
  .qk {
    position: relative;
    display: flex;
    align-items: center;
    gap: 12px;
    height: 58px;
    padding-right: 48px;
    border-radius: 10px;
    overflow: hidden;
    background: color-mix(in srgb, var(--text) 6%, transparent);
    text-align: left;
    animation: rise 420ms var(--ease) both;
    animation-delay: calc(var(--i) * 30ms);
    transition: background var(--t-fast);
  }
  .qk:hover {
    background: color-mix(in srgb, var(--text) 10%, transparent);
  }
  .qk img {
    width: 58px;
    height: 58px;
    object-fit: cover;
  }
  .qk span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 13.5px;
    font-weight: 600;
  }
  .qp {
    position: absolute;
    right: 10px;
    display: grid;
    place-items: center;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: var(--text);
    color: var(--bg);
    opacity: 0;
    transition: opacity var(--t-fast);
  }
  .qk:hover .qp {
    opacity: 1;
  }
  @keyframes rise {
    from {
      opacity: 0;
      transform: translateY(8px);
    }
  }
  .pill {
    display: flex;
    align-items: center;
    gap: 7px;
    height: 36px;
    padding: 0 14px;
    border-radius: 99px;
    background: color-mix(in srgb, var(--text) 7%, transparent);
    color: var(--text);
    font-size: 13px;
    font-weight: 600;
    transition: background var(--t-fast);
  }
  .pill:hover {
    background: color-mix(in srgb, var(--text) 12%, transparent);
  }
  .chips {
    display: flex;
    gap: 8px;
    margin: 6px 0 18px;
  }
  .chips button {
    height: 34px;
    padding: 0 15px;
    border-radius: 99px;
    background: color-mix(in srgb, var(--text) 6%, transparent);
    color: var(--muted);
    font-size: 13.5px;
    font-weight: 550;
  }
  .chips button.on {
    background: var(--text);
    color: var(--bg);
  }
  .hero,
  .ahero {
    display: flex;
    align-items: flex-end;
    gap: 28px;
    margin: 12px 0 26px;
  }
  .cov {
    flex: none;
    display: grid;
    place-items: center;
    width: 220px;
    height: 220px;
    border-radius: 18px;
    overflow: hidden;
    background: color-mix(in srgb, var(--text) 7%, transparent);
    box-shadow: 0 30px 60px -30px rgba(0, 0, 0, 0.9);
    color: var(--muted);
  }
  .cov img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .cov.liked {
    background: linear-gradient(135deg, color-mix(in srgb, var(--text) 22%, transparent), color-mix(in srgb, var(--text) 4%, transparent));
    color: var(--text);
  }
  .cov.mosaic {
    grid-template-columns: 1fr 1fr;
  }
  .cov.mosaic:has(img:only-child) {
    grid-template-columns: 1fr;
  }
  .hx {
    min-width: 0;
  }
  .hx em {
    font-style: normal;
    font-size: 12.5px;
    font-weight: 600;
    color: var(--muted);
  }
  .hx h1 {
    margin: 4px 0 8px;
    font-size: clamp(28px, 4vw, 48px);
    line-height: 1.05;
  }
  .hx p {
    margin: 0;
    font-size: 13.5px;
    color: var(--muted);
  }
  .hx p button {
    color: var(--text);
    font-weight: 600;
  }
  .hx p button:hover {
    text-decoration: underline;
  }
  .hb {
    display: flex;
    gap: 8px;
    margin-top: 18px;
  }
  .play {
    display: flex;
    align-items: center;
    gap: 8px;
    height: 44px;
    padding: 0 22px;
    border-radius: 99px;
    background: var(--text);
    color: var(--bg);
    font-weight: 650;
    transition: transform 220ms var(--spring);
  }
  .play:hover {
    transform: scale(1.03);
  }
  .play:disabled {
    opacity: 0.4;
  }
  .ahero {
    position: relative;
    align-items: center;
    padding: 30px;
    border-radius: 24px;
    overflow: hidden;
    isolation: isolate;
  }
  .ahero .bg {
    position: absolute;
    inset: -40px;
    z-index: -1;
    width: calc(100% + 80px);
    height: calc(100% + 80px);
    object-fit: cover;
    filter: blur(50px) saturate(1.3) brightness(0.45);
  }
  .aimg {
    flex: none;
    width: 170px;
    height: 170px;
    border-radius: 50%;
    overflow: hidden;
    background: color-mix(in srgb, var(--text) 8%, transparent);
    box-shadow: 0 20px 50px -20px rgba(0, 0, 0, 0.9);
  }
  .aimg img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .ahero h1,
  .ahero em {
    color: #fff;
  }
  .about {
    max-width: 760px;
    margin: 30px 0 0;
    font-size: 13.5px;
    line-height: 1.65;
    color: var(--muted);
    white-space: pre-line;
    display: -webkit-box;
    -webkit-line-clamp: 6;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .msg {
    padding: 30px 0;
    color: var(--faint);
    font-size: 14px;
  }
  .skel {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
    gap: 14px;
    margin-top: 20px;
  }
  .skel div {
    aspect-ratio: 1;
    border-radius: 14px;
    background: color-mix(in srgb, var(--text) 5%, transparent);
    animation: pulse 1.4s ease-in-out infinite;
    animation-delay: calc(var(--i) * 90ms);
  }
  .skel.list {
    grid-template-columns: 1fr;
    gap: 8px;
  }
  .skel.list div {
    aspect-ratio: auto;
    height: 48px;
  }
  .skel.hero-s {
    display: block;
    height: 220px;
    border-radius: 18px;
    background: color-mix(in srgb, var(--text) 5%, transparent);
    animation: pulse 1.4s ease-in-out infinite;
  }
  @keyframes pulse {
    50% {
      opacity: 0.45;
    }
  }
  aside {
    display: flex;
    flex-direction: column;
    min-height: 0;
    padding: 16px 14px;
    background: color-mix(in srgb, var(--text) 2.5%, transparent);
  }
  .ah {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 10px;
  }
  .tabs {
    display: flex;
    gap: 4px;
  }
  .tabs button {
    height: 32px;
    padding: 0 13px;
    border-radius: 99px;
    color: var(--muted);
    font-size: 13px;
    font-weight: 600;
  }
  .tabs button.on {
    background: color-mix(in srgb, var(--text) 9%, transparent);
    color: var(--text);
  }
  .x {
    display: grid;
    place-items: center;
    width: 30px;
    height: 30px;
    border-radius: 50%;
    color: var(--muted);
  }
  .x:hover {
    background: var(--hover);
    color: var(--text);
  }
  .q,
  .ly {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
  }
  .q h4 {
    margin: 14px 6px 6px;
    font-size: 12px;
    color: var(--faint);
    font-weight: 600;
  }
  .qi {
    display: flex;
    align-items: center;
    border-radius: 10px;
  }
  .qi:hover {
    background: var(--hover);
  }
  .qb,
  .qi.now {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 6px;
    text-align: left;
  }
  .qi img {
    flex: none;
    width: 40px;
    height: 40px;
    border-radius: 7px;
    object-fit: cover;
  }
  .qi span {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }
  .qi b,
  .qi em {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .qi b {
    font-size: 13.5px;
    font-weight: 550;
  }
  .qi em {
    font-style: normal;
    font-size: 12px;
    color: var(--muted);
  }
  .rm {
    display: grid;
    place-items: center;
    width: 30px;
    height: 30px;
    margin-right: 4px;
    border-radius: 50%;
    color: var(--muted);
    opacity: 0;
  }
  .qi:hover .rm {
    opacity: 1;
  }
  .rm:hover {
    color: var(--text);
  }
  .rad {
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 16px 6px 4px;
    font-size: 12.5px;
    color: var(--muted);
  }
  .words {
    margin: 0;
    padding: 6px 8px 30px;
    font-size: 17px;
    font-weight: 600;
    line-height: 1.7;
    white-space: pre-line;
  }
  .src {
    display: block;
    padding: 0 8px;
    font-size: 11.5px;
    color: var(--faint);
    font-style: normal;
  }
  .bar {
    grid-column: 1 / -1;
  }
  .full {
    position: absolute;
    inset: 0 0 84px;
    z-index: 20;
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 50px;
    align-items: center;
    padding: 50px 70px;
    overflow: hidden;
    background: #000;
    isolation: isolate;
  }
  .full .bg {
    position: absolute;
    inset: -80px;
    z-index: -1;
    width: calc(100% + 160px);
    height: calc(100% + 160px);
    object-fit: cover;
    filter: blur(70px) saturate(1.4) brightness(0.42);
  }
  .down {
    position: absolute;
    top: 18px;
    left: 18px;
    display: grid;
    place-items: center;
    width: 42px;
    height: 42px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.1);
    color: #fff;
  }
  .down:hover {
    background: rgba(255, 255, 255, 0.18);
  }
  .fl {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    color: #fff;
  }
  .big {
    width: min(100%, 52vh);
    aspect-ratio: 1;
    border-radius: 18px;
    object-fit: cover;
    box-shadow: 0 40px 80px -30px rgba(0, 0, 0, 0.9);
  }
  .fl h2 {
    margin: 26px 0 6px;
    font-size: 26px;
  }
  .fl p {
    margin: 0;
    color: rgba(255, 255, 255, 0.7);
  }
  .fr {
    max-height: 100%;
    overflow-y: auto;
    color: #fff;
    mask-image: linear-gradient(transparent, #000 40px, #000 calc(100% - 40px), transparent);
    scrollbar-width: none;
  }
  .fr .words {
    font-size: 24px;
    padding: 40px 0;
  }
  .fr .msg {
    color: rgba(255, 255, 255, 0.6);
  }
</style>
