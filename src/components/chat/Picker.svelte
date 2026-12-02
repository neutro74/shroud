<script>
  // The picker above Chat's message box: emoji (with Steam's emoticons, by game), GIFs and stickers.
  // Emoji go into the message where you're typing; a GIF or a sticker is sent straight away.
  import { fly, fade } from 'svelte/transition';
  import { cubicOut } from 'svelte/easing';
  import { onMount, tick } from 'svelte';
  import { emo, emoticonUrl, STICKERS, stickerStill, stickerChar, sticker, used } from '../../lib/emoji.svelte.js';
  import { api } from '../../lib/account.svelte.js';
  import { pic, ytimg } from '../../lib/youtube.svelte.js';
  import { Search, X, Smile, Sticker, Clock } from '@lucide/svelte';

  let { oninsert, onsend, onclose } = $props();
  let tab = $state(localStorage.getItem('shroud:picker-tab') || 'emoji');
  $effect(() => localStorage.setItem('shroud:picker-tab', tab));
  let q = $state('');
  let input = $state();
  let box = $state();
  onMount(() => setTimeout(() => input?.focus({ preventScroll: true }), 60));

  /* ----- emoji ----- */
  let groups = $state([]);
  onMount(async () => {
    const data = (await import('unicode-emoji-json/data-by-group.json')).default;
    groups = data.filter((g) => g.slug !== 'component').map((g) => ({ name: g.name.replace(' & ', ' and '), list: g.emojis.map((e) => ({ e: e.emoji, n: e.name })) }));
  });
  const steamGroups = $derived.by(() => {
    const by = new Map();
    for (const x of emo.steam) by.set(x.game, [...(by.get(x.game) ?? []), x.name]);
    return [...by];
  });
  const term = $derived(q.trim().toLowerCase());
  const foundEmoji = $derived(term ? groups.flatMap((g) => g.list).filter((x) => x.n.includes(term)).slice(0, 120) : []);
  const foundSteam = $derived(term ? emo.steam.filter((x) => x.name.toLowerCase().includes(term.replace(/:/g, ''))).slice(0, 80) : []);
  // Shift keeps the picker open for another.
  function putEmoji(token, e) {
    used(token);
    oninsert(token.startsWith(':') ? token + ' ' : token);
    if (!e?.shiftKey) onclose();
  }

  /* ----- GIFs ----- */
  let gifs = $state([]);
  let gifNext = $state(null);
  let gifErr = $state('');
  let gifBusy = $state(false);
  let gifTimer;
  async function loadGifs(more = false) {
    gifBusy = true;
    gifErr = '';
    const qq = q.trim();
    try {
      const r = await api('GET', `/chat/gifs?q=${encodeURIComponent(qq)}${more && gifNext ? `&pos=${encodeURIComponent(gifNext)}` : ''}`);
      if (qq !== q.trim()) return;
      gifs = more ? [...gifs, ...r.items] : r.items;
      gifNext = r.next;
    } catch (e) {
      gifErr = e.message;
    } finally {
      gifBusy = false;
    }
  }
  $effect(() => {
    if (tab !== 'gif') return;
    q;
    clearTimeout(gifTimer);
    gifTimer = setTimeout(() => loadGifs(), gifs.length || q ? 300 : 0);
    return () => clearTimeout(gifTimer);
  });
  function gifScroll(e) {
    const s = e.currentTarget;
    if (!gifBusy && gifNext && s.scrollTop + s.clientHeight > s.scrollHeight - 300) loadGifs(true);
  }

  /* ----- stickers ----- */
  const stickerNames = new Map();
  const foundStickers = $derived(term && groups.length ? STICKERS.filter((cp) => (stickerNames.get(cp) ?? '').includes(term)) : STICKERS);
  $effect(() => {
    if (!groups.length || stickerNames.size) return;
    const by = new Map(groups.flatMap((g) => g.list).map((x) => [x.e.replace(/️/g, ''), x.n]));
    for (const cp of STICKERS) stickerNames.set(cp, by.get(stickerChar(cp).replace(/️/g, '')) ?? '');
  });

  function outside(e) {
    if (box && !box.contains(e.target) && !e.target.closest?.('.pickb')) onclose();
  }
  async function switchTo(t) {
    tab = t;
    await tick();
    input?.focus({ preventScroll: true });
  }
</script>

<svelte:window onpointerdown={outside} onkeydown={(e) => e.key === 'Escape' && (e.stopPropagation(), onclose())} />

<div class="pk" bind:this={box} transition:fly={{ y: 10, duration: 220, easing: cubicOut }}>
  <div class="head">
    <div class="tabs">
      <button class:on={tab === 'emoji'} onclick={() => switchTo('emoji')}><Smile size={15} /> Emoji</button>
      <button class:on={tab === 'gif'} onclick={() => switchTo('gif')}><b class="g">GIF</b> GIFs</button>
      <button class:on={tab === 'sticker'} onclick={() => switchTo('sticker')}><Sticker size={15} /> Stickers</button>
    </div>
    <label class="srch">
      <Search size={14} />
      <input bind:this={input} bind:value={q} placeholder={tab === 'gif' ? 'Search GIFs' : tab === 'sticker' ? 'Search stickers' : 'Search emoji and :emoticons:'} />
      {#if q}<button onclick={() => (q = '')} aria-label="Clear"><X size={13} /></button>{/if}
    </label>
  </div>

  {#key tab}
    <div class="body" in:fade={{ duration: 160 }} onscroll={tab === 'gif' ? gifScroll : null}>
      {#if tab === 'emoji'}
        {#if term}
          {#if foundSteam.length}
            <h5>Emoticons</h5>
            <div class="grid steam">{#each foundSteam as x (x.name)}<button onclick={(e) => putEmoji(`:${x.name}:`, e)} title=":{x.name}:"><img src={emoticonUrl(x.name)} alt="" loading="lazy" /></button>{/each}</div>
          {/if}
          {#if foundEmoji.length}
            <h5>Emoji</h5>
            <div class="grid">{#each foundEmoji as x (x.e)}<button onclick={(e) => putEmoji(x.e, e)} title={x.n}>{x.e}</button>{/each}</div>
          {/if}
          {#if !foundSteam.length && !foundEmoji.length}<p class="none">Nothing called “{q}”.</p>{/if}
        {:else}
          {#if emo.recent.length}
            <h5><Clock size={12} /> Recently used</h5>
            <div class="grid">
              {#each emo.recent as t (t)}
                <button onclick={(e) => putEmoji(t, e)} title={t}>{#if t.startsWith(':')}<img src={emoticonUrl(t.slice(1, -1))} alt="" />{:else}{t}{/if}</button>
              {/each}
            </div>
          {/if}
          {#each steamGroups as [game, names] (game)}
            <h5>{game}</h5>
            <div class="grid steam">{#each names as n (n)}<button onclick={(e) => putEmoji(`:${n}:`, e)} title=":{n}:"><img src={emoticonUrl(n)} alt="" loading="lazy" /></button>{/each}</div>
          {/each}
          {#each groups as g (g.name)}
            <h5>{g.name}</h5>
            <div class="grid">{#each g.list as x (x.e)}<button onclick={(e) => putEmoji(x.e, e)} title={x.n}>{x.e}</button>{/each}</div>
          {/each}
        {/if}
      {:else if tab === 'gif'}
        {#if gifErr}
          <p class="none">{gifErr}</p>
        {:else}
          <div class="gifs">
            {#each gifs as g, i (g.url + i)}
              <button class="gf" onclick={() => (onsend(g.url), onclose())} style:aspect-ratio="{g.w} / {g.h}"><img use:ytimg src={pic(g.preview)} alt="" loading="lazy" /></button>
            {/each}
            {#if gifBusy}{#each Array(6) as _, i (i)}<span class="gsk" style:--i={i}></span>{/each}{/if}
          </div>
          {#if !gifBusy && !gifs.length}<p class="none">No GIFs for “{q}”.</p>{/if}
        {/if}
      {:else}
        <div class="grid stk">
          {#each foundStickers as cp (cp)}
            <button onclick={() => (onsend(sticker(cp)), onclose())} title={stickerNames.get(cp) || ''}><img use:ytimg src={stickerStill(cp)} alt="" loading="lazy" /></button>
          {:else}
            <p class="none">No stickers like “{q}”.</p>
          {/each}
        </div>
      {/if}
    </div>
  {/key}
</div>

<style>
  .pk {
    position: absolute;
    right: 0;
    bottom: calc(100% + 10px);
    z-index: 40;
    display: flex;
    flex-direction: column;
    width: min(420px, 92vw);
    height: min(460px, 60vh);
    border-radius: 18px;
    background: var(--surface);
    box-shadow:
      0 0 0 1px var(--line),
      0 24px 60px -18px rgba(0, 0, 0, 0.75);
    overflow: hidden;
    transform-origin: bottom right;
  }
  .head {
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 10px 10px 8px;
  }
  .tabs {
    display: flex;
    gap: 4px;
  }
  .tabs button {
    display: flex;
    align-items: center;
    gap: 7px;
    height: 32px;
    padding: 0 12px;
    border-radius: 10px;
    color: var(--muted);
    font-size: 13px;
    font-weight: 600;
    transition:
      background var(--t-fast),
      color var(--t-fast);
  }
  .tabs button:hover {
    color: var(--text);
    background: var(--hover);
  }
  .tabs button.on {
    color: var(--text);
    background: color-mix(in srgb, var(--text) 9%, transparent);
  }
  .g {
    padding: 0 3px;
    border: 1.5px solid currentColor;
    border-radius: 4px;
    font-size: 8.5px;
    line-height: 12px;
    font-weight: 800;
  }
  .srch {
    display: flex;
    align-items: center;
    gap: 8px;
    height: 34px;
    padding: 0 10px;
    border-radius: 10px;
    background: color-mix(in srgb, var(--text) 6%, transparent);
    color: var(--faint);
  }
  .srch input {
    flex: 1;
    min-width: 0;
    border: 0;
    outline: none;
    background: none;
    color: var(--text);
    font: 13.5px var(--font);
  }
  .srch button {
    display: grid;
    color: var(--muted);
  }
  .body {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 0 8px 10px;
    overscroll-behavior: contain;
  }
  h5 {
    position: sticky;
    top: 0;
    z-index: 1;
    display: flex;
    align-items: center;
    gap: 6px;
    margin: 0;
    padding: 10px 4px 6px;
    background: var(--surface);
    color: var(--faint);
    font-size: 11.5px;
    font-weight: 650;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(38px, 1fr));
    gap: 2px;
  }
  .grid button {
    display: grid;
    place-items: center;
    aspect-ratio: 1;
    border-radius: 9px;
    font-size: 24px;
    line-height: 1;
    transition:
      background var(--t-fast),
      transform 180ms var(--spring);
  }
  .grid button:hover {
    background: var(--hover);
    transform: scale(1.12);
  }
  .grid img {
    width: 30px;
    height: 30px;
    object-fit: contain;
  }
  .grid.stk {
    grid-template-columns: repeat(auto-fill, minmax(76px, 1fr));
    gap: 4px;
    padding-top: 4px;
  }
  .stk img {
    width: 64px;
    height: 64px;
  }
  .gifs {
    columns: 2;
    column-gap: 6px;
    padding-top: 4px;
  }
  .gf,
  .gsk {
    display: block;
    width: 100%;
    margin-bottom: 6px;
    border-radius: 10px;
    overflow: hidden;
    break-inside: avoid;
    background: color-mix(in srgb, var(--text) 6%, transparent);
  }
  .gf img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 300ms var(--ease);
  }
  .gf:hover img {
    transform: scale(1.04);
  }
  .gsk {
    height: 110px;
    animation: pulse 1.3s ease-in-out infinite;
    animation-delay: calc(var(--i) * 90ms);
  }
  @keyframes pulse {
    50% {
      opacity: 0.45;
    }
  }
  .none {
    padding: 30px 10px;
    text-align: center;
    color: var(--faint);
    font-size: 13px;
  }
</style>
