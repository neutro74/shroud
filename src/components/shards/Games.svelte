<script>
  // The Games Shard: the admins' catalog of games (each one hosted where it lives), with favourites and
  // recently played kept on the account. A game opens full-size here, through the proxy.
  import { fly, fade, scale, slide } from 'svelte/transition';
  import { flip } from 'svelte/animate';
  import { cubicOut } from 'svelte/easing';
  import { api, mediaUrl, isAdmin, syncedDoc, uploadImage } from '../../lib/account.svelte.js';
  import { toast } from '../../lib/state.svelte.js';
  import { hostOf } from '../../lib/url.js';
  import Favicon from '../ui/Favicon.svelte';
  import ProxyFrame from '../ui/ProxyFrame.svelte';
  import Modal from '../ui/Modal.svelte';
  import Switch from '../ui/Switch.svelte';
  import { Search, Heart, Play, Plus, Pencil, Trash2, ChevronLeft, Maximize, RotateCw, Upload, Gamepad2, Clock } from '@lucide/svelte';

  let games = $state(null);
  let q = $state('');
  let tag = $state('All');
  let playing = $state(null);
  let loaded = $state(false);
  let reload = $state(0);
  let editing = $state(null);
  let stage = $state();
  const mine = syncedDoc('games', { fav: [], recent: [] });

  async function load() {
    try {
      games = (await api('GET', '/games')).games;
    } catch (e) {
      toast(e.message, { icon: 'alert' });
      games = [];
    }
  }
  $effect(() => {
    load();
  });

  const tags = $derived(['All', 'Favourites', ...new Set((games ?? []).flatMap((g) => g.tags))]);
  const shown = $derived(
    (games ?? []).filter((g) => (tag === 'All' ? true : tag === 'Favourites' ? mine.data.fav.includes(g.id) : g.tags.includes(tag))).filter((g) => !q || (g.title + ' ' + g.description + ' ' + g.tags.join(' ')).toLowerCase().includes(q.toLowerCase())),
  );
  const featured = $derived((games ?? []).filter((g) => g.featured));
  const recent = $derived(mine.data.recent.map((id) => games?.find((g) => g.id === id)).filter(Boolean).slice(0, 6));
  let hero = $state(0);
  $effect(() => {
    if (featured.length < 2) return;
    const t = setInterval(() => (hero = (hero + 1) % featured.length), 7000);
    return () => clearInterval(t);
  });

  function play(g) {
    loaded = false;
    playing = g;
    mine.data.recent = [g.id, ...mine.data.recent.filter((x) => x !== g.id)].slice(0, 20);
    api('POST', '/games/played', { id: g.id }).catch(() => {});
  }
  function fav(g, e) {
    e?.stopPropagation();
    mine.data.fav = mine.data.fav.includes(g.id) ? mine.data.fav.filter((x) => x !== g.id) : [...mine.data.fav, g.id];
  }

  async function save() {
    try {
      await api('POST', '/admin/games/save', editing);
      editing = null;
      load();
    } catch (e) {
      toast(e.message, { icon: 'alert' });
    }
  }
  async function remove(g) {
    if (!confirm(`Remove ${g.title}?`)) return;
    await api('POST', '/admin/games/delete', { id: g.id });
    editing = null;
    load();
  }
  let uploading = $state(false);
  function pickCover() {
    const i = document.createElement('input');
    i.type = 'file';
    i.accept = 'image/*';
    i.onchange = async () => {
      if (!i.files?.[0]) return;
      uploading = true;
      try {
        editing.cover = await uploadImage(i.files[0], { width: 960, height: 540 });
      } catch (e) {
        toast(e.message, { icon: 'alert' });
      } finally {
        uploading = false;
      }
    };
    i.click();
  }
</script>

{#snippet cover(g, big = false)}
  {#if g.cover}
    <img class="cv" src={mediaUrl(g.cover)} alt="" loading="lazy" />
  {:else}
    <!-- No cover yet: a quiet title card. -->
    <div class="gen" class:big>
      <span class="fav"><Favicon url={g.url} size={big ? 34 : 26} /></span>
      <span class="gt">{g.title}</span>
    </div>
  {/if}
{/snippet}

{#if playing}
  <div class="player" in:scale={{ start: 0.97, duration: 320, easing: cubicOut, opacity: 0 }}>
    <header class="pb">
      <button class="back" onclick={() => (playing = null)}><ChevronLeft size={16} /> Games</button>
      <span class="pt"><Favicon url={playing.url} size={16} /> {playing.title}</span>
      <span class="grow"></span>
      <button class="icon-btn" class:on={mine.data.fav.includes(playing.id)} title="Favourite" onclick={() => fav(playing)}><Heart size={16} fill={mine.data.fav.includes(playing.id) ? 'currentColor' : 'none'} /></button>
      <button class="icon-btn" title="Restart" onclick={() => ((loaded = false), reload++)}><RotateCw size={16} /></button>
      <button class="icon-btn" title="Full screen" onclick={() => stage?.requestFullscreen?.()}><Maximize size={16} /></button>
    </header>
    <div class="stage" bind:this={stage}>
      <ProxyFrame url={playing.url} reloadKey={reload} onload={() => setTimeout(() => (loaded = true), 300)} />
      {#if !loaded}
        <div class="loading" out:fade={{ duration: 400 }}>
          {@render cover(playing, true)}
          <span class="lt"><span class="spin"></span> Loading {playing.title}</span>
        </div>
      {/if}
    </div>
  </div>
{:else}
  <div class="lib" in:fade={{ duration: 220 }}>
    <div class="inner">
      {#if featured.length}
        {@const f = featured[hero % featured.length]}
        <section class="hero">
          {#key f.id}
            <div class="hbg" in:fade={{ duration: 700 }}>{@render cover(f, true)}</div>
          {/key}
          <div class="hshade"></div>
          <div class="hc">
            <span class="kick">Featured</span>
            {#key f.id}
              <div in:fly={{ y: 10, duration: 420, easing: cubicOut }}>
                <h1>{f.title}</h1>
                <p>{f.description}</p>
              </div>
            {/key}
            <div class="ha">
              <button class="playb" onclick={() => play(f)}><Play size={16} fill="currentColor" /> Play</button>
              <button class="ghost" class:on={mine.data.fav.includes(f.id)} onclick={(e) => fav(f, e)}><Heart size={16} fill={mine.data.fav.includes(f.id) ? 'currentColor' : 'none'} /></button>
            </div>
            {#if featured.length > 1}
              <div class="pips">{#each featured as _, i (i)}<button class:on={i === hero % featured.length} onclick={() => (hero = i)} aria-label="Featured {i + 1}"></button>{/each}</div>
            {/if}
          </div>
        </section>
      {/if}

      {#if recent.length}
        <h4><Clock size={14} /> Jump back in</h4>
        <div class="row">
          {#each recent as g (g.id)}
            <button class="mini" onclick={() => play(g)}>
              <div class="mc">{@render cover(g)}</div>
              <span>{g.title}</span>
            </button>
          {/each}
        </div>
      {/if}

      <div class="bar">
        <div class="tags">
          {#each tags as t (t)}
            <button class:on={tag === t} onclick={() => (tag = t)}>{#if t === 'Favourites'}<Heart size={12} />{/if}{t}</button>
          {/each}
        </div>
        <label class="srch"><Search size={15} /><input bind:value={q} placeholder="Search games" /></label>
        {#if isAdmin()}<button class="btn" onclick={() => (editing = { title: '', url: '', description: '', tags: '', cover: null, featured: false })}><Plus size={14} /> Add game</button>{/if}
      </div>

      <div class="grid">
        {#each shown as g, i (g.id)}
          <div class="card" style:--i={i} animate:flip={{ duration: 280 }}>
            <button class="cbtn" onclick={() => play(g)}>
              <div class="art">
                {@render cover(g)}
                <span class="hov"><span class="pl"><Play size={18} fill="currentColor" /></span></span>
              </div>
              <div class="meta">
                <b>{g.title}</b>
                <span>{g.tags.join(' · ') || hostOf(g.url)}</span>
              </div>
            </button>
            <button class="heart" class:on={mine.data.fav.includes(g.id)} onclick={(e) => fav(g, e)} aria-label="Favourite"><Heart size={14} fill={mine.data.fav.includes(g.id) ? 'currentColor' : 'none'} /></button>
            {#if isAdmin()}<button class="edit" onclick={() => (editing = { ...g, tags: g.tags.join(', ') })} aria-label="Edit"><Pencil size={13} /></button>{/if}
          </div>
        {/each}
        {#if games && !shown.length}
          <div class="empty"><Gamepad2 size={30} strokeWidth={1.4} /><p>{tag === 'Favourites' ? 'Heart a game to keep it here.' : 'Nothing matches.'}</p></div>
        {/if}
      </div>
    </div>
  </div>
{/if}

{#if editing}
  <Modal onclose={() => (editing = null)} width={480} label="Game">
    <div class="dlg">
      <h3>{editing.id ? 'Edit game' : 'Add a game'}</h3>
      <button class="cover-pick" onclick={pickCover}>
        {#if editing.cover}<img src={mediaUrl(editing.cover)} alt="" />{:else}<span><Upload size={18} /> {uploading ? 'Uploading…' : 'Cover image (16:9)'}</span>{/if}
      </button>
      <label>Title<input class="field" bind:value={editing.title} maxlength="80" /></label>
      <label>Address<input class="field" bind:value={editing.url} placeholder="https://…" spellcheck="false" /></label>
      <label>Description<textarea class="field" rows="2" bind:value={editing.description} maxlength="400"></textarea></label>
      <label>Tags<input class="field" bind:value={editing.tags} placeholder="Racing, Multiplayer" /></label>
      <div class="sw"><span>Featured at the top</span><Switch bind:checked={editing.featured} /></div>
      <div class="acts">
        {#if editing.id}<button class="btn danger" onclick={() => remove(editing)}><Trash2 size={14} /> Remove</button>{/if}
        <span class="grow"></span>
        <button class="btn" onclick={() => (editing = null)}>Cancel</button>
        <button class="btn primary" disabled={!editing.title.trim() || !editing.url.trim()} onclick={save}>Save</button>
      </div>
    </div>
  </Modal>
{/if}

<style>
  .lib {
    position: absolute;
    inset: 0;
    overflow-y: auto;
  }
  .inner {
    max-width: 1180px;
    margin: 0 auto;
    padding: 24px 28px 60px;
  }
  .hero {
    position: relative;
    height: 340px;
    margin-bottom: 30px;
    border-radius: 24px;
    overflow: hidden;
    border: 1px solid var(--line);
    isolation: isolate;
  }
  .hbg {
    position: absolute;
    inset: 0;
    z-index: -2;
  }
  .hbg :global(.cv),
  .hbg :global(.gen) {
    width: 100%;
    height: 100%;
    transform: scale(1.04);
    animation: drift 16s ease-in-out infinite alternate;
  }
  @keyframes drift {
    to {
      transform: scale(1.1) translate(-1%, -1%);
    }
  }
  .hshade {
    position: absolute;
    inset: 0;
    z-index: -1;
    background: linear-gradient(90deg, rgba(8, 9, 14, 0.92) 0%, rgba(8, 9, 14, 0.6) 45%, transparent 80%);
  }
  .hc {
    position: absolute;
    left: 36px;
    bottom: 32px;
    max-width: 440px;
  }
  .kick {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--muted);
  }
  .hc h1 {
    margin: 6px 0 6px;
    font-size: 40px;
    font-weight: 750;
    letter-spacing: -0.025em;
    color: #fff;
  }
  .hc p {
    margin: 0 0 18px;
    color: rgba(255, 255, 255, 0.72);
  }
  .ha {
    display: flex;
    gap: 8px;
  }
  .playb {
    display: flex;
    align-items: center;
    gap: 8px;
    height: 44px;
    padding: 0 24px;
    border-radius: 14px;
    background: #fff;
    color: #0c0d12;
    font-weight: 650;
    font-size: 15px;
    transition: transform 260ms var(--spring);
  }
  .playb:hover {
    transform: scale(1.04);
  }
  .playb:active {
    transform: scale(0.96);
  }
  .ghost {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    border-radius: 14px;
    background: rgba(255, 255, 255, 0.12);
    color: #fff;
    backdrop-filter: blur(10px);
  }
  .ghost.on {
    color: var(--text);
  }
  .pips {
    display: flex;
    gap: 6px;
    margin-top: 18px;
  }
  .pips button {
    width: 18px;
    height: 4px;
    border-radius: 99px;
    background: rgba(255, 255, 255, 0.25);
    transition:
      width 300ms var(--glide),
      background 200ms;
  }
  .pips button.on {
    width: 34px;
    background: #fff;
  }
  h4 {
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 0 0 12px;
    font-size: 13px;
    font-weight: 650;
    color: var(--muted);
  }
  .row {
    display: flex;
    gap: 12px;
    margin-bottom: 28px;
    overflow-x: auto;
    padding-bottom: 4px;
  }
  .mini {
    flex: none;
    width: 170px;
    text-align: left;
    color: var(--muted);
    font-size: 12.5px;
  }
  .mc {
    height: 96px;
    margin-bottom: 7px;
    border-radius: 14px;
    overflow: hidden;
    border: 1px solid var(--line);
    transition: transform 300ms var(--spring);
  }
  .mini:hover .mc {
    transform: translateY(-3px);
  }
  .bar {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 16px;
  }
  .tags {
    flex: 1;
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
  }
  .tags button {
    display: flex;
    align-items: center;
    gap: 5px;
    height: 32px;
    padding: 0 13px;
    border-radius: 99px;
    background: var(--surface);
    border: 1px solid var(--line);
    color: var(--muted);
    font-weight: 500;
    transition:
      background var(--t-fast),
      color var(--t-fast);
  }
  .tags button.on {
    background: var(--text);
    color: var(--bg);
  }
  .srch {
    display: flex;
    align-items: center;
    gap: 8px;
    width: 220px;
    height: 36px;
    padding: 0 12px;
    border-radius: 11px;
    background: var(--surface);
    border: 1px solid var(--line);
    color: var(--faint);
  }
  .srch input {
    flex: 1;
    min-width: 0;
    background: none;
    border: 0;
    outline: none;
    color: var(--text);
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 16px;
  }
  .card {
    position: relative;
    animation: rise 460ms var(--ease) both;
    animation-delay: calc(var(--i) * 30ms);
  }
  @keyframes rise {
    from {
      opacity: 0;
      transform: translateY(12px);
    }
  }
  .cbtn {
    display: block;
    width: 100%;
    text-align: left;
  }
  .art {
    position: relative;
    aspect-ratio: 16 / 9;
    border-radius: 18px;
    overflow: hidden;
    border: 1px solid var(--line);
    transition:
      transform 340ms var(--spring),
      box-shadow 300ms;
  }
  .cbtn:hover .art {
    transform: translateY(-4px);
    box-shadow: 0 22px 40px -22px rgba(0, 0, 0, 0.8);
  }
  .hov {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    background: rgba(0, 0, 0, 0.35);
    opacity: 0;
    transition: opacity 220ms;
  }
  .pl {
    display: grid;
    place-items: center;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    background: #fff;
    color: #0c0d12;
    transform: scale(0.8);
    transition: transform 300ms var(--spring);
  }
  .cbtn:hover .hov {
    opacity: 1;
  }
  .cbtn:hover .pl {
    transform: none;
  }
  .meta {
    display: flex;
    flex-direction: column;
    padding: 9px 2px 0;
  }
  .meta b {
    font-weight: 600;
  }
  .meta span {
    font-size: 12px;
    color: var(--faint);
  }
  .heart,
  .edit {
    position: absolute;
    top: 10px;
    display: grid;
    place-items: center;
    width: 30px;
    height: 30px;
    border-radius: 10px;
    background: rgba(10, 10, 16, 0.55);
    color: #fff;
    backdrop-filter: blur(8px);
    opacity: 0;
    transition:
      opacity var(--t-fast),
      transform 260ms var(--spring);
  }
  .heart {
    right: 10px;
  }
  .edit {
    right: 46px;
  }
  .card:hover .heart,
  .card:hover .edit,
  .heart.on {
    opacity: 1;
  }
  .heart.on {
    color: var(--text);
  }
  .heart:active {
    transform: scale(0.85);
  }
  .empty {
    grid-column: 1 / -1;
    display: grid;
    justify-items: center;
    gap: 8px;
    padding: 50px 0;
    color: var(--faint);
  }
  .empty p {
    margin: 0;
  }
  .cv {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  /* A title card for games without a cover: monochrome, with the game's own icon. */
  .gen {
    position: relative;
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    gap: 10px;
    padding: 18px;
    background:
      radial-gradient(120% 90% at 85% 0%, color-mix(in srgb, var(--text) 9%, transparent), transparent 60%),
      repeating-linear-gradient(135deg, color-mix(in srgb, var(--text) 3%, transparent) 0 1px, transparent 1px 14px),
      var(--surface2);
  }
  .gen.big {
    padding: 36px 40px;
    justify-content: center;
    align-items: flex-end;
  }
  .gen .fav {
    display: grid;
    place-items: center;
    width: 46px;
    height: 46px;
    border-radius: 14px;
    background: var(--surface);
    border: 1px solid var(--line);
  }
  .gen.big .fav {
    width: 84px;
    height: 84px;
    border-radius: 24px;
  }
  .gt {
    font-size: 17px;
    font-weight: 700;
    letter-spacing: -0.01em;
    color: var(--text);
  }
  .gen.big .gt {
    display: none;
  }
  .player {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    background: #000;
  }
  .pb {
    display: flex;
    align-items: center;
    gap: 10px;
    height: 46px;
    flex: none;
    padding: 0 10px 0 8px;
    background: var(--bg);
    border-bottom: 1px solid var(--line);
  }
  .back {
    display: flex;
    align-items: center;
    gap: 3px;
    height: 30px;
    padding: 0 10px 0 6px;
    border-radius: 9px;
    color: var(--muted);
    font-weight: 550;
  }
  .back:hover {
    background: var(--hover);
    color: var(--text);
  }
  .pt {
    display: flex;
    align-items: center;
    gap: 8px;
    font-weight: 600;
  }
  .grow {
    flex: 1;
  }
  .icon-btn.on {
    color: var(--text);
  }
  .stage {
    position: relative;
    flex: 1;
    min-height: 0;
    background: #000;
  }
  .loading {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
  }
  .loading > :global(*:first-child) {
    flex: 1;
  }
  .lt {
    position: absolute;
    left: 50%;
    bottom: 40px;
    translate: -50% 0;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 9px 16px;
    border-radius: 99px;
    background: rgba(10, 10, 16, 0.6);
    backdrop-filter: blur(10px);
    color: #fff;
  }
  .spin {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    border: 2px solid rgba(255, 255, 255, 0.3);
    border-top-color: #fff;
    animation: spin 700ms linear infinite;
  }
  @keyframes spin {
    to {
      transform: rotate(1turn);
    }
  }
  .dlg {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 22px;
  }
  .dlg h3 {
    margin: 0;
    font-size: 17px;
  }
  .dlg label {
    display: flex;
    flex-direction: column;
    gap: 6px;
    font-size: 12px;
    font-weight: 600;
    color: var(--muted);
  }
  .dlg .field {
    height: auto;
    min-height: 38px;
    padding: 9px 11px;
    border-radius: 10px;
    color: var(--text);
    font-weight: 450;
    font-size: 13.5px;
    resize: vertical;
  }
  .cover-pick {
    aspect-ratio: 16 / 9;
    border-radius: 14px;
    overflow: hidden;
    background: var(--surface2);
    border: 1px dashed var(--line);
    color: var(--muted);
  }
  .cover-pick span {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }
  .cover-pick img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .sw {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 13px;
  }
  .acts {
    display: flex;
    gap: 8px;
  }
  .btn:disabled {
    opacity: 0.45;
    pointer-events: none;
  }
</style>
