<script>
  // The YouTube app: Home (picked from what you watch and who you follow), search, channels, playlists, and your
  // library. Everything streams through the Pi.
  import { fade, fly } from 'svelte/transition';
  import { cubicOut } from 'svelte/easing';
  import { yt, nav, goBack, lib, get, pic, ytimg, isSub, toggleSub, toggleIn } from '../../lib/youtube.svelte.js';
  import { tip } from '../../lib/tooltip.js';
  import { toast } from '../../lib/state.svelte.js';
  import Card from '../youtube/Card.svelte';
  import Row from '../youtube/Row.svelte';
  import Watch from '../youtube/Watch.svelte';
  import { House, Search, Clock, ThumbsUp, History, ListVideo, Users, ArrowLeft, X, TvMinimalPlay, Trash2, Play } from '@lucide/svelte';

  const TOPICS = [
    ['foryou', 'For you'],
    ['music', 'Music'],
    ['gaming', 'Gaming'],
    ['sports', 'Sports'],
    ['science', 'Science'],
    ['news', 'News'],
    ['comedy', 'Comedy'],
    ['movies', 'Movies'],
    ['learning', 'Learning'],
  ];
  const view = $derived(yt.view);
  let q = $state('');
  $effect(() => {
    if (view.name === 'search') q = view.q;
  });
  function search(e) {
    e?.preventDefault();
    const s = q.trim();
    if (!s) return;
    const m = s.match(/(?:youtu\.be\/|[?&]v=|\/shorts\/)([\w-]{11})/);
    if (m) return nav({ name: 'watch', id: m[1] });
    nav({ name: 'search', q: s, type: 'all' });
  }

  /* ----- Home: related to what you watched last and new from who you follow; topics when there's nothing yet ----- */
  let topic = $state('foryou');
  let home = $state(null);
  let homeErr = $state('');
  $effect(() => {
    if (view.name !== 'home') return;
    const tp = topic;
    home = null;
    homeErr = '';
    loadHome(tp)
      .then((items) => tp === topic && (home = items))
      .catch((e) => (homeErr = e.message));
  });
  async function loadHome(tp) {
    if (tp !== 'foryou') return (await get(`/yt/feed?topic=${tp}`)).items;
    const seeds = lib.data.history.slice(0, 3).map((h) => h.video.id);
    const subs = lib.data.subs.slice(0, 4);
    const parts = await Promise.all([
      ...seeds.map((id) => get(`/yt/video?id=${id}`).then((r) => r.related.filter((x) => x.kind === 'video').slice(0, 8)).catch(() => [])),
      ...subs.map((c) => get(`/yt/channel?id=${c.id}`).then((r) => r.items.filter((x) => x.kind === 'video').slice(0, 4).map((x) => ({ ...x, channel: { ...x.channel, id: c.id, name: x.channel.name || c.name, avatar: x.channel.avatar ?? c.avatar } }))).catch(() => [])),
    ]);
    let items = [];
    const max = Math.max(0, ...parts.map((p) => p.length));
    for (let i = 0; i < max; i++) for (const p of parts) if (p[i]) items.push(p[i]);
    const seen = new Set(lib.data.history.slice(0, 20).map((h) => h.video.id));
    items = items.filter((x) => !seen.has(x.id) && seen.add(x.id));
    if (items.length < 12) {
      const [a, b] = await Promise.all([get('/yt/feed?topic=music'), get('/yt/feed?topic=gaming')]);
      for (let i = 0; i < 12; i++) for (const x of [a.items[i], b.items[i]]) if (x && !seen.has(x.id) && seen.add(x.id)) items.push(x);
    }
    return items;
  }

  /* ----- search, channels and playlists, with "more" ----- */
  let page = $state(null);
  let pageErr = $state('');
  let loadingMore = $state(false);
  $effect(() => {
    const v = view;
    if (!['search', 'channel', 'playlist'].includes(v.name) || v.local) return;
    page = null;
    pageErr = '';
    const path = v.name === 'search' ? `/yt/search?q=${encodeURIComponent(v.q)}${v.type !== 'all' ? '&type=' + v.type : ''}` : v.name === 'channel' ? `/yt/channel?id=${v.id}${v.tab ? '&tab=' + v.tab : ''}` : `/yt/playlist?id=${v.id}`;
    get(path)
      .then((r) => v === view && (page = { ...r, items: [...r.items] }))
      .catch((e) => (pageErr = e.message));
  });
  async function loadMore() {
    if (!page?.more || loadingMore) return;
    loadingMore = true;
    const path = view.name === 'search' ? '/yt/search' : view.name === 'channel' ? '/yt/channel' : '/yt/playlist';
    try {
      const r = await get(`${path}?more=${page.more}`);
      page.items = [...page.items, ...r.items];
      page.more = r.more;
    } catch (e) {
      toast(e.message, { icon: 'alert' });
    } finally {
      loadingMore = false;
    }
  }
  function onScroll(e) {
    const el = e.currentTarget;
    if (el.scrollHeight - el.scrollTop - el.clientHeight < 600) loadMore();
  }

  /* ----- your library ----- */
  const localList = $derived(view.name === 'playlist' && view.local ? (view.key ? { title: { later: 'Watch later', liked: 'Liked videos' }[view.key], items: lib.data[view.key] } : (() => { const l = lib.data.lists.find((x) => x.id === view.id); return l && { title: l.name, items: l.videos, list: l }; })()) : null);
  const subsFeed = $state({ items: null });
  $effect(() => {
    if (view.name !== 'subs') return;
    subsFeed.items = null;
    Promise.all(lib.data.subs.slice(0, 12).map((c) => get(`/yt/channel?id=${c.id}`).then((r) => r.items.filter((x) => x.kind === 'video').slice(0, 6).map((x) => ({ ...x, channel: { id: c.id, name: c.name, avatar: c.avatar } }))).catch(() => []))).then((parts) => {
      const out = [];
      const max = Math.max(0, ...parts.map((p) => p.length));
      for (let i = 0; i < max; i++) for (const p of parts) if (p[i]) out.push(p[i]);
      subsFeed.items = out;
    });
  });
  function removeFromLocal(v) {
    if (view.key) toggleIn(view.key, v);
    else if (localList?.list) localList.list.videos = localList.list.videos.filter((x) => x.id !== v.id);
  }
  function deleteList(l) {
    if (!confirm(`Delete “${l.name}”?`)) return;
    lib.data.lists = lib.data.lists.filter((x) => x.id !== l.id);
    goBack();
  }

  const NAV = [
    ['home', 'Home', House],
    ['subs', 'Subscriptions', Users],
    ['history', 'History', History],
    ['later', 'Watch later', Clock],
    ['liked', 'Liked videos', ThumbsUp],
  ];
  function go(id) {
    yt.back = [];
    if (id === 'later' || id === 'liked') nav({ name: 'playlist', local: true, key: id });
    else nav({ name: id });
  }
  const on = (id) => (id === 'later' || id === 'liked' ? view.name === 'playlist' && view.key === id : view.name === id);
</script>

<div class="yt">
  <aside class="side">
    <div class="brand"><TvMinimalPlay size={22} strokeWidth={1.7} /> YouTube</div>
    {#each NAV as [id, label, I] (id)}
      <button class="nv" class:on={on(id)} onclick={() => go(id)}><I size={18} strokeWidth={1.8} /> {label}</button>
    {/each}
    {#if lib.data.lists.length}
      <span class="hd">Playlists</span>
      {#each lib.data.lists as l (l.id)}
        <button class="nv" class:on={view.name === 'playlist' && view.id === l.id && view.local} onclick={() => (yt.back = [], nav({ name: 'playlist', local: true, id: l.id }))}><ListVideo size={18} strokeWidth={1.8} /> <span class="el">{l.name}</span></button>
      {/each}
    {/if}
    {#if lib.data.subs.length}
      <span class="hd">Subscriptions</span>
      {#each lib.data.subs as c (c.id)}
        <button class="nv ch" class:on={view.name === 'channel' && view.id === c.id} onclick={() => nav({ name: 'channel', id: c.id })}>
          {#if c.avatar}<img use:ytimg src={pic(c.avatar)} alt="" />{:else}<span class="ph"></span>{/if}<span class="el">{c.name}</span>
        </button>
      {/each}
    {/if}
  </aside>

  <main class="yt-main" onscroll={onScroll}>
    <header class="top">
      {#if yt.back.length}<button class="back" onclick={goBack} use:tip={'Back'} in:fade={{ duration: 150 }}><ArrowLeft size={18} /></button>{/if}
      <form class="sb" onsubmit={search}>
        <Search size={16} strokeWidth={1.9} />
        <input bind:value={q} placeholder="Search YouTube, or paste a link" spellcheck="false" />
        {#if q}<button type="button" class="clr" onclick={() => (q = '')} aria-label="Clear"><X size={14} /></button>{/if}
      </form>
    </header>

    {#key view}
      <div class="view" in:fade={{ duration: 220 }}>
        {#if view.name === 'watch'}
          <Watch id={view.id} t={view.t ?? 0} />
        {:else if view.name === 'home'}
          <div class="pad">
            <div class="chips">
              {#each TOPICS as [id, label] (id)}<button class:on={topic === id} onclick={() => (topic = id)}>{label}</button>{/each}
            </div>
            {#if home}
              <div class="grid">{#each home as v, i (v.id)}<Card {v} {i} />{/each}</div>
            {:else if homeErr}
              <p class="msg">Couldn't load videos: {homeErr}</p>
            {:else}
              <div class="grid">{#each Array(12) as _, i (i)}<div class="sk"></div>{/each}</div>
            {/if}
          </div>
        {:else if view.name === 'search'}
          <div class="pad narrow">
            <div class="chips">
              {#each [['all', 'All'], ['video', 'Videos'], ['channel', 'Channels'], ['playlist', 'Playlists']] as [t, l] (t)}
                <button class:on={view.type === t} onclick={() => nav({ ...view, type: t })}>{l}</button>
              {/each}
            </div>
            {#if page}
              <div class="list">
                {#each page.items as x, i (x.kind + x.id)}
                  {#if x.kind === 'channel'}
                    <div class="chrow" style:--i={i}>
                      <button class="cav" onclick={() => nav({ name: 'channel', id: x.id })}>{#if x.avatar}<img use:ytimg src={pic(x.avatar)} alt="" />{/if}</button>
                      <button class="cinfo" onclick={() => nav({ name: 'channel', id: x.id })}><b>{x.name}</b><em>{x.subs}</em></button>
                      <button class="sub" class:on={isSub(x.id)} onclick={() => toggleSub(x)}>{isSub(x.id) ? 'Subscribed' : 'Subscribe'}</button>
                    </div>
                  {:else}
                    <Row v={x} {i} big />
                  {/if}
                {:else}
                  <p class="msg">Nothing found for “{view.q}”.</p>
                {/each}
              </div>
              {#if loadingMore}<div class="more"><span class="spin"></span></div>{/if}
            {:else if pageErr}
              <p class="msg">{pageErr}</p>
            {:else}
              <div class="list">{#each Array(6) as _, i (i)}<div class="sk wide"></div>{/each}</div>
            {/if}
          </div>
        {:else if view.name === 'channel'}
          {#if page?.channel}
            {@const c = page.channel}
            <div class="pad">
              {#if c.banner}<div class="banner" in:fade><img use:ytimg src={pic(c.banner)} alt="" /></div>{/if}
              <div class="chead">
                {#if c.avatar}<img use:ytimg class="cimg" src={pic(c.avatar)} alt="" />{/if}
                <div class="ct">
                  <h1>{c.name}</h1>
                  <span>{[c.subs, c.count].filter(Boolean).join(' · ')}</span>
                  {#if c.description}<p>{c.description.slice(0, 160)}{c.description.length > 160 ? '…' : ''}</p>{/if}
                </div>
                <button class="sub big" class:on={isSub(c.id)} onclick={() => toggleSub(c)}>{isSub(c.id) ? 'Subscribed' : 'Subscribe'}</button>
              </div>
              <div class="chips tabs">
                {#each [['videos', 'Videos'], ['shorts', 'Shorts'], ['playlists', 'Playlists']] as [t, l] (t)}
                  <button class:on={(view.tab ?? 'videos') === t} onclick={() => (yt.view = { ...view, tab: t })}>{l}</button>
                {/each}
              </div>
              <div class="grid">{#each page.items as v, i (v.kind + v.id)}<Card {v} {i} compact />{:else}<p class="msg">Nothing here.</p>{/each}</div>
              {#if loadingMore}<div class="more"><span class="spin"></span></div>{/if}
            </div>
          {:else if pageErr}
            <p class="msg pad">{pageErr}</p>
          {:else}
            <div class="pad"><div class="sk banner"></div><div class="grid">{#each Array(8) as _, i (i)}<div class="sk"></div>{/each}</div></div>
          {/if}
        {:else if view.name === 'playlist'}
          {@const pl = view.local ? localList : page?.playlist && { title: page.playlist.title, sub: [page.playlist.channel.name, page.playlist.count, page.playlist.views].filter(Boolean).join(' · '), items: page.items }}
          <div class="pad narrow">
            {#if pl}
              <div class="plhead">
                <div>
                  <h1>{pl.title}</h1>
                  <span>{pl.sub ?? `${pl.items.length} video${pl.items.length === 1 ? '' : 's'}`}</span>
                </div>
                <span class="grow"></span>
                {#if pl.items.length}<button class="sub" onclick={() => nav({ name: 'watch', id: pl.items[0].id })}><Play size={15} fill="currentColor" /> Play</button>{/if}
                {#if pl.list}<button class="icon" use:tip={'Delete playlist'} onclick={() => deleteList(pl.list)}><Trash2 size={16} /></button>{/if}
              </div>
              <div class="list">
                {#each pl.items as v, i (v.id)}
                  <Row {v} {i} n={i + 1} onremove={view.local ? removeFromLocal : null} />
                {:else}
                  <p class="msg">{view.key === 'later' ? 'Videos you save for later show up here.' : view.key === 'liked' ? 'Videos you like show up here.' : 'Empty. Save videos to it from their page.'}</p>
                {/each}
              </div>
            {:else if pageErr}
              <p class="msg">{pageErr}</p>
            {:else}
              <div class="list">{#each Array(6) as _, i (i)}<div class="sk wide"></div>{/each}</div>
            {/if}
          </div>
        {:else if view.name === 'history'}
          <div class="pad narrow">
            <div class="plhead">
              <h1>History</h1>
              <span class="grow"></span>
              {#if lib.data.history.length}<button class="icon" use:tip={'Clear history'} onclick={() => confirm('Clear your watch history?') && (lib.data.history = [])}><Trash2 size={16} /></button>{/if}
            </div>
            <div class="list">
              {#each lib.data.history as h, i (h.video.id)}
                <Row v={h.video} {i} onremove={() => (lib.data.history = lib.data.history.filter((x) => x.video.id !== h.video.id))} />
              {:else}
                <p class="msg">Videos you watch show up here.</p>
              {/each}
            </div>
          </div>
        {:else if view.name === 'subs'}
          <div class="pad">
            {#if !lib.data.subs.length}
              <div class="empty"><Users size={28} strokeWidth={1.5} /><b>No subscriptions yet</b><span>Subscribe to channels and their new videos show up here.</span></div>
            {:else if subsFeed.items}
              <div class="grid">{#each subsFeed.items as v, i (v.id)}<Card {v} {i} />{/each}</div>
            {:else}
              <div class="grid">{#each Array(12) as _, i (i)}<div class="sk"></div>{/each}</div>
            {/if}
          </div>
        {/if}
      </div>
    {/key}
  </main>
</div>

<style>
  .yt {
    position: absolute;
    inset: 0;
    display: flex;
    background: var(--bg);
  }
  .side {
    width: 236px;
    flex: none;
    display: flex;
    flex-direction: column;
    gap: 2px;
    overflow-y: auto;
    padding: 18px 12px 20px 16px;
    background: color-mix(in srgb, var(--text) 2.5%, transparent);
  }
  .brand {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 4px 10px 16px;
    font-size: 17px;
    font-weight: 700;
    letter-spacing: -0.01em;
  }
  .nv {
    display: flex;
    align-items: center;
    gap: 14px;
    height: 40px;
    padding: 0 12px;
    border-radius: 12px;
    color: var(--muted);
    font-weight: 550;
    text-align: left;
    transition:
      background var(--t),
      color var(--t);
  }
  .nv:hover {
    background: var(--hover);
    color: var(--text);
  }
  .nv.on {
    background: color-mix(in srgb, var(--text) 9%, transparent);
    color: var(--text);
  }
  .nv.ch img,
  .ph {
    width: 24px;
    height: 24px;
    flex: none;
    border-radius: 50%;
    background: color-mix(in srgb, var(--text) 8%, transparent);
  }
  .nv.ch {
    gap: 12px;
  }
  .el {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .hd {
    margin: 18px 12px 6px;
    font-size: 11.5px;
    font-weight: 600;
    color: var(--faint);
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
  .yt-main {
    position: relative;
    flex: 1;
    min-width: 0;
    overflow-y: auto;
  }
  .top {
    position: sticky;
    top: 0;
    z-index: 10;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    padding: 14px 28px;
    background: linear-gradient(var(--bg) 75%, transparent);
  }
  .back {
    position: absolute;
    left: 28px;
    display: grid;
    place-items: center;
    width: 38px;
    height: 38px;
    border-radius: 50%;
    color: var(--muted);
  }
  .back:hover {
    background: var(--hover);
    color: var(--text);
  }
  .sb {
    display: flex;
    align-items: center;
    gap: 10px;
    width: min(620px, 100%);
    height: 44px;
    padding: 0 12px 0 18px;
    border-radius: 22px;
    background: color-mix(in srgb, var(--text) 6%, transparent);
    color: var(--faint);
    transition:
      background var(--t),
      box-shadow var(--t);
  }
  .sb:focus-within {
    background: color-mix(in srgb, var(--text) 8%, transparent);
    box-shadow: 0 0 0 1px color-mix(in srgb, var(--text) 18%, transparent);
  }
  .sb input {
    flex: 1;
    min-width: 0;
    background: none;
    border: 0;
    outline: none;
    color: var(--text);
    font-size: 14.5px;
  }
  .clr {
    display: grid;
    place-items: center;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    color: var(--muted);
  }
  .pad {
    padding: 6px 28px 80px;
  }
  .narrow {
    max-width: 1100px;
    margin: 0 auto;
  }
  .chips {
    display: flex;
    gap: 8px;
    overflow-x: auto;
    padding-bottom: 18px;
    scrollbar-width: none;
  }
  .chips button {
    flex: none;
    height: 34px;
    padding: 0 15px;
    border-radius: 11px;
    background: color-mix(in srgb, var(--text) 7%, transparent);
    font-weight: 550;
    font-size: 13.5px;
    transition:
      background var(--t),
      color var(--t);
  }
  .chips button:hover {
    background: color-mix(in srgb, var(--text) 12%, transparent);
  }
  .chips button.on {
    background: var(--text);
    color: var(--bg);
  }
  .chips.tabs {
    margin-top: 22px;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(270px, 1fr));
    gap: 30px 18px;
  }
  .list {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .sk {
    aspect-ratio: 16 / 11;
    border-radius: 14px;
    background: color-mix(in srgb, var(--text) 5%, transparent);
    animation: pulse 1.4s ease-in-out infinite;
  }
  .sk.wide {
    aspect-ratio: auto;
    height: 200px;
  }
  .sk.banner {
    aspect-ratio: auto;
    height: 160px;
    margin-bottom: 24px;
  }
  @keyframes pulse {
    50% {
      opacity: 0.5;
    }
  }
  .msg {
    color: var(--muted);
    padding: 20px 0;
  }
  .more {
    display: flex;
    justify-content: center;
    padding: 24px;
  }
  .spin {
    width: 22px;
    height: 22px;
    border-radius: 50%;
    border: 2px solid color-mix(in srgb, var(--text) 20%, transparent);
    border-top-color: var(--text);
    animation: rot 0.8s linear infinite;
  }
  @keyframes rot {
    to {
      transform: rotate(360deg);
    }
  }
  .chrow {
    display: flex;
    align-items: center;
    gap: 20px;
    padding: 14px 6px;
    animation: rise 420ms var(--ease) both;
  }
  @keyframes rise {
    from {
      opacity: 0;
      transform: translateY(8px);
    }
  }
  .cav {
    width: min(360px, 40%);
    display: flex;
    justify-content: center;
  }
  .cav img {
    width: 120px;
    height: 120px;
    border-radius: 50%;
  }
  .cinfo {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }
  .cinfo b {
    font-size: 17px;
  }
  .cinfo em {
    font-style: normal;
    color: var(--muted);
    font-size: 13px;
  }
  .sub {
    display: flex;
    align-items: center;
    gap: 7px;
    height: 38px;
    padding: 0 18px;
    border-radius: 19px;
    background: var(--text);
    color: var(--bg);
    font-weight: 650;
    transition:
      background var(--t),
      color var(--t);
  }
  .sub.on {
    background: color-mix(in srgb, var(--text) 10%, transparent);
    color: var(--text);
  }
  .sub.big {
    height: 42px;
    padding: 0 22px;
  }
  .icon {
    display: grid;
    place-items: center;
    width: 38px;
    height: 38px;
    border-radius: 50%;
    color: var(--muted);
    background: color-mix(in srgb, var(--text) 7%, transparent);
  }
  .icon:hover {
    color: var(--text);
  }
  .banner {
    height: clamp(100px, 16vw, 200px);
    border-radius: 20px;
    overflow: hidden;
    margin-bottom: 24px;
  }
  .banner img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .chead {
    display: flex;
    align-items: center;
    gap: 22px;
  }
  .cimg {
    width: 110px;
    height: 110px;
    border-radius: 50%;
    flex: none;
  }
  .ct {
    flex: 1;
    min-width: 0;
  }
  .ct h1,
  .plhead h1 {
    margin: 0;
    font-size: 28px;
    font-weight: 750;
    letter-spacing: -0.02em;
  }
  .ct span,
  .plhead span {
    color: var(--muted);
    font-size: 13.5px;
  }
  .ct p {
    margin: 6px 0 0;
    color: var(--muted);
    font-size: 13px;
  }
  .plhead {
    display: flex;
    align-items: center;
    gap: 10px;
    margin: 6px 0 20px;
  }
  .grow {
    flex: 1;
  }
  .empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    padding: 80px 20px;
    color: var(--muted);
    text-align: center;
  }
  .empty b {
    color: var(--text);
    font-size: 16px;
  }
</style>
