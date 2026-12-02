<script>
  // Watching a video: the player, what it is and who made it, what you can do with it, and what's next.
  import { fade, fly, scale, slide } from 'svelte/transition';
  import { cubicOut } from 'svelte/easing';
  import { get, nav, pic, ytimg, lib, isSub, toggleSub, inList, toggleIn, newList, toggleInList, watched, resumeAt, download, fmtCount } from '../../lib/youtube.svelte.js';
  import { chat, send as sendChat, dmPeer } from '../../lib/chat.svelte.js';
  import { toast } from '../../lib/state.svelte.js';
  import Player from './Player.svelte';
  import Row from './Row.svelte';
  import { ThumbsUp, ListPlus, Share2, Download, Check, Plus, Link, MessageSquare, Clock, Repeat } from '@lucide/svelte';

  let { id, t = 0 } = $props();
  let data = $state(null);
  let error = $state('');
  let more = $state(false);
  let pop = $state(null);
  let autoplay = $state(localStorage.getItem('shroud:yt-auto') !== '0');
  let listName = $state('');

  $effect(() => {
    const vid = id;
    data = null;
    error = '';
    more = false;
    pop = null;
    get(`/yt/video?id=${vid}`)
      .then((r) => {
        if (vid !== id) return;
        data = r;
        watched({ ...r.video, duration: fmtDur(r.video.duration), views: r.video.views != null ? fmtCount(r.video.views) + ' views' : '', published: r.video.ago }, resumeAt(vid), r.video.duration);
      })
      .catch((e) => (error = e.message));
  });
  $effect(() => localStorage.setItem('shroud:yt-auto', autoplay ? '1' : '0'));

  const v = $derived(data?.video);
  const next = $derived(data?.related.find((x) => x.kind === 'video'));
  const card = $derived(v ? { id: v.id, title: v.title, channel: v.channel, duration: fmtDur(v.duration), views: v.views ? fmtCount(v.views) + ' views' : '', published: v.ago } : null);
  function fmtDur(s) {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(s % 60).padStart(2, '0');
  }
  function goNext() {
    if (next) nav({ name: 'watch', id: next.id });
  }

  async function copyLink() {
    await navigator.clipboard.writeText(`https://youtu.be/${v.id}`);
    toast('Link copied', { icon: 'link' });
    pop = null;
  }
  const targets = $derived([...chat.dms.map((d) => ({ id: d.id, name: dmPeer(d)?.display ?? 'Direct message' })), ...chat.channels.filter((c) => c.kind === 'text').map((c) => ({ id: c.id, name: '#' + c.name }))]);
  async function share(to) {
    pop = null;
    try {
      await sendChat(to.id, `https://youtu.be/${v.id}`);
      toast(`Sent to ${to.name}`, { icon: 'chat' });
    } catch (e) {
      toast(e.message, { icon: 'alert' });
    }
  }
  function save(e) {
    e.preventDefault();
    if (!listName.trim()) return;
    newList(listName, card);
    toast(`Saved to ${listName.trim()}`, { icon: 'check' });
    listName = '';
  }
  function grab(q) {
    pop = null;
    const a = document.createElement('a');
    a.href = download(v.id, q);
    a.rel = 'noopener';
    document.body.append(a);
    a.click();
    a.remove();
    toast(q === 'audio' ? 'Downloading the audio…' : `Downloading in ${q}p…`, { icon: 'update' });
  }
  const desc = $derived(v?.description ?? '');
</script>

<svelte:window onpointerdown={(e) => pop && !e.target.closest?.('.popw') && (pop = null)} />

<div class="watch">
  <div class="left">
    {#if v}
      {#key v.id}
        <Player video={v} start={t || resumeAt(v.id)} onprogress={(time, dur) => watched(card, time, dur)} onended={() => autoplay && next && setTimeout(goNext, 1200)} onnext={next ? goNext : null} />
      {/key}
      <div in:fly={{ y: 10, duration: 360, easing: cubicOut }}>
        <h1>{v.title}</h1>
        <div class="bar">
          <button class="ch" onclick={() => nav({ name: 'channel', id: v.channel.id })}>
            {#if v.channel.avatar}<img use:ytimg src={pic(v.channel.avatar)} alt="" />{/if}
            <span><b>{v.channel.name}</b><em>{v.channel.subs}</em></span>
          </button>
          <button class="sub" class:on={isSub(v.channel.id)} onclick={() => toggleSub(v.channel)}>
            {#key isSub(v.channel.id)}<span in:fade={{ duration: 150 }}>{isSub(v.channel.id) ? 'Subscribed' : 'Subscribe'}</span>{/key}
          </button>
          <span class="grow"></span>
          <button class="pill" class:on={inList('liked', v.id)} onclick={() => toggleIn('liked', card)}>
            <ThumbsUp size={16} fill={inList('liked', v.id) ? 'currentColor' : 'none'} /> {v.likes ? fmtCount(v.likes) : 'Like'}
          </button>
          <div class="popw">
            <button class="pill" class:on={pop === 'save'} onclick={() => (pop = pop === 'save' ? null : 'save')}><ListPlus size={16} /> Save</button>
            {#if pop === 'save'}
              <div class="pop" transition:scale={{ start: 0.95, duration: 160 }}>
                <button class="opt" onclick={() => toggleIn('later', card)}><Clock size={15} /> Watch later {#if inList('later', v.id)}<Check size={15} class="ck" />{/if}</button>
                {#each lib.data.lists as l (l.id)}
                  <button class="opt" onclick={() => toggleInList(l, card)}><ListPlus size={15} /> {l.name} {#if l.videos.some((x) => x.id === v.id)}<Check size={15} class="ck" />{/if}</button>
                {/each}
                <form class="nl" onsubmit={save}><Plus size={15} /><input bind:value={listName} placeholder="New playlist" /></form>
              </div>
            {/if}
          </div>
          <div class="popw">
            <button class="pill" class:on={pop === 'share'} onclick={() => (pop = pop === 'share' ? null : 'share')}><Share2 size={16} /> Share</button>
            {#if pop === 'share'}
              <div class="pop" transition:scale={{ start: 0.95, duration: 160 }}>
                <button class="opt" onclick={copyLink}><Link size={15} /> Copy link</button>
                {#if targets.length}<span class="lab">Send in Chat</span>{/if}
                <div class="scroll">
                  {#each targets as to (to.id)}<button class="opt" onclick={() => share(to)}><MessageSquare size={15} /> {to.name}</button>{/each}
                </div>
              </div>
            {/if}
          </div>
          <div class="popw">
            <button class="pill icon" class:on={pop === 'dl'} onclick={() => (pop = pop === 'dl' ? null : 'dl')} aria-label="Download"><Download size={16} /></button>
            {#if pop === 'dl'}
              <div class="pop" transition:scale={{ start: 0.95, duration: 160 }}>
                <span class="lab">Download</span>
                {#each [...new Set(v.qualities.map((q) => q.height))].filter((h) => [1080, 720, 480, 360].includes(h)) as h (h)}
                  <button class="opt" onclick={() => grab(h)}><Download size={15} /> Video, {h}p</button>
                {/each}
                <button class="opt" onclick={() => grab('audio')}><Download size={15} /> Audio only</button>
              </div>
            {/if}
          </div>
        </div>
        <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
        <div class="desc" class:open={more} onclick={() => !more && (more = true)}>
          <b>{v.views != null ? fmtCount(v.views) + ' views' : ''} · {v.published || v.ago}</b>
          <p>{more ? desc : desc.slice(0, 220) + (desc.length > 220 ? '…' : '')}</p>
          {#if desc.length > 220}<button class="mo" onclick={(e) => (e.stopPropagation(), (more = !more))}>{more ? 'Show less' : 'Show more'}</button>{/if}
        </div>
      </div>
    {:else if error}
      <div class="err" in:fade><b>This video won't play here.</b><span>{error}</span></div>
    {:else}
      <div class="sk player"></div>
      <div class="sk line"></div>
      <div class="sk line short"></div>
    {/if}
  </div>

  <aside class="next">
    <div class="nh">
      <b>Up next</b>
      <button class="auto" class:on={autoplay} onclick={() => (autoplay = !autoplay)}><Repeat size={14} /> Autoplay <i class="sw"><i></i></i></button>
    </div>
    {#if data}
      {#each data.related as r, i (r.kind + r.id)}
        <Row v={r} {i} />
      {/each}
    {:else}
      {#each Array(8) as _, i (i)}<div class="sk row"></div>{/each}
    {/if}
  </aside>
</div>

<style>
  .watch {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 400px;
    gap: 28px;
    max-width: 1700px;
    margin: 0 auto;
    padding: 20px 28px 80px;
  }
  @media (max-width: 1100px) {
    .watch {
      grid-template-columns: 1fr;
    }
  }
  h1 {
    margin: 16px 0 12px;
    font-size: 20px;
    font-weight: 700;
    letter-spacing: -0.01em;
    line-height: 1.3;
  }
  .bar {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;
  }
  .ch {
    display: flex;
    align-items: center;
    gap: 11px;
    text-align: left;
    margin-right: 8px;
  }
  .ch img {
    width: 42px;
    height: 42px;
    border-radius: 50%;
  }
  .ch span {
    display: flex;
    flex-direction: column;
  }
  .ch b {
    font-weight: 650;
  }
  .ch em {
    font-style: normal;
    font-size: 12.5px;
    color: var(--muted);
  }
  .sub {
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
  .grow {
    flex: 1;
  }
  .pill {
    display: flex;
    align-items: center;
    gap: 7px;
    height: 38px;
    padding: 0 15px;
    border-radius: 19px;
    background: color-mix(in srgb, var(--text) 8%, transparent);
    font-weight: 600;
    font-size: 13.5px;
    transition: background var(--t);
  }
  .pill.icon {
    width: 38px;
    padding: 0;
    justify-content: center;
  }
  .pill:hover,
  .pill.on {
    background: color-mix(in srgb, var(--text) 14%, transparent);
  }
  .popw {
    position: relative;
  }
  .pop {
    position: absolute;
    right: 0;
    top: 46px;
    z-index: 20;
    width: 260px;
    padding: 6px;
    border-radius: 16px;
    background: var(--raised);
    box-shadow:
      0 0 0 1px var(--line),
      0 20px 50px -20px rgba(0, 0, 0, 0.8);
    transform-origin: top right;
  }
  .opt {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    height: 38px;
    padding: 0 12px;
    border-radius: 10px;
    text-align: left;
    font-size: 13.5px;
  }
  .opt:hover {
    background: var(--hover);
  }
  .opt :global(.ck) {
    margin-left: auto;
  }
  .lab {
    display: block;
    margin: 8px 12px 4px;
    font-size: 11.5px;
    font-weight: 600;
    color: var(--faint);
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
  .scroll {
    max-height: 220px;
    overflow-y: auto;
  }
  .nl {
    display: flex;
    align-items: center;
    gap: 10px;
    height: 38px;
    margin-top: 4px;
    padding: 0 12px;
    border-top: 1px solid var(--line);
    color: var(--muted);
  }
  .nl input {
    flex: 1;
    min-width: 0;
    background: none;
    border: 0;
    outline: none;
    color: var(--text);
  }
  .desc {
    margin-top: 16px;
    padding: 14px 16px;
    border-radius: 16px;
    background: color-mix(in srgb, var(--text) 5%, transparent);
    font-size: 13.5px;
    cursor: pointer;
    transition: background var(--t);
  }
  .desc:hover:not(.open) {
    background: color-mix(in srgb, var(--text) 8%, transparent);
  }
  .desc.open {
    cursor: auto;
  }
  .desc p {
    margin: 6px 0 0;
    white-space: pre-wrap;
    line-height: 1.6;
    overflow-wrap: anywhere;
  }
  .mo {
    margin-top: 8px;
    font-weight: 650;
  }
  .next {
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .nh {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 6px 8px;
  }
  .auto {
    display: flex;
    align-items: center;
    gap: 7px;
    color: var(--muted);
    font-size: 12.5px;
  }
  .sw {
    position: relative;
    width: 28px;
    height: 16px;
    border-radius: 8px;
    background: color-mix(in srgb, var(--text) 14%, transparent);
    transition: background var(--t);
  }
  .sw i {
    position: absolute;
    top: 2px;
    left: 2px;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: var(--text);
    transition: transform 240ms var(--spring);
  }
  .auto.on .sw {
    background: var(--text);
  }
  .auto.on .sw i {
    background: var(--bg);
    transform: translateX(12px);
  }
  .err {
    aspect-ratio: 16 / 9;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 6px;
    border-radius: 18px;
    background: color-mix(in srgb, var(--text) 5%, transparent);
    color: var(--muted);
    text-align: center;
    padding: 20px;
  }
  .err b {
    color: var(--text);
  }
  .sk {
    border-radius: 14px;
    background: color-mix(in srgb, var(--text) 5%, transparent);
    animation: pulse 1.4s ease-in-out infinite;
  }
  .sk.player {
    aspect-ratio: 16 / 9;
    border-radius: 18px;
  }
  .sk.line {
    height: 22px;
    margin-top: 16px;
    width: 70%;
  }
  .sk.line.short {
    width: 40%;
  }
  .sk.row {
    height: 94px;
    margin-bottom: 8px;
  }
  @keyframes pulse {
    50% {
      opacity: 0.5;
    }
  }
</style>
