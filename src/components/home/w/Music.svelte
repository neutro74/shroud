<script>
  // Music: what's playing, over its own cover blurred, with the controls (and what's next, when large).
  // Nothing playing: what you played last, a tap away.
  import { fade } from 'svelte/transition';
  import { mus, mlib, current, toggle, next, prev, playList, cover, byline, jump } from '../../../lib/music.svelte.js';
  import { ytimg } from '../../../lib/youtube.svelte.js';
  import { openApp } from '../../../lib/shards.js';
  import { Play, Pause, SkipForward, SkipBack, Music2 } from '@lucide/svelte';

  let { size } = $props();
  const s = $derived(current() ?? mlib.data.recent[0] ?? null);
  const live = $derived(!!current());
  const pct = $derived(mus.duration ? (mus.time / mus.duration) * 100 : 0);
  const upnext = $derived(live ? mus.queue.slice(mus.index + 1, mus.index + 4) : mlib.data.recent.slice(1, 4));
  function play(e) {
    e.stopPropagation();
    if (live) toggle();
    else if (s) playList(mlib.data.recent, 0);
  }
</script>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
<div class="wg mu {size}" onclick={() => openApp('music')}>
  {#if s}
    {#key s.id}<img class="bg" use:ytimg src={cover(s, 120)} alt="" in:fade={{ duration: 600 }} />{/key}
    <div class="shade"></div>
  {/if}
  {#if !s}
    <div class="empty"><span class="ic"><Music2 size="1.6em" /></span><b>Music</b><span>Play something and it shows here.</span></div>
  {:else if size === 's'}
    <div class="art">{#key s.id}<img use:ytimg src={cover(s, 240)} alt="" in:fade={{ duration: 400 }} />{/key}</div>
    <div class="row">
      <span class="tt"><b>{s.title}</b><em>{byline(s)}</em></span>
      <button class="pp" onclick={play} aria-label={mus.playing ? 'Pause' : 'Play'}>{#if live && mus.playing}<Pause size="1em" fill="currentColor" />{:else}<Play size="1em" fill="currentColor" />{/if}</button>
    </div>
  {:else}
    <div class="main">
      <div class="art">{#key s.id}<img use:ytimg src={cover(s, 300)} alt="" in:fade={{ duration: 400 }} />{/key}</div>
      <div class="info">
        <span class="lbl">{live ? (mus.playing ? 'Now playing' : 'Paused') : 'Played last'}</span>
        <b>{s.title}</b>
        <em>{byline(s)}</em>
        <div class="ctl">
          <button onclick={(e) => (e.stopPropagation(), prev())} aria-label="Previous" disabled={!live}><SkipBack size="1em" fill="currentColor" /></button>
          <button class="pp" onclick={play} aria-label={mus.playing ? 'Pause' : 'Play'}>{#if live && mus.playing}<Pause size="1em" fill="currentColor" />{:else}<Play size="1em" fill="currentColor" />{/if}</button>
          <button onclick={(e) => (e.stopPropagation(), next())} aria-label="Next" disabled={!live}><SkipForward size="1em" fill="currentColor" /></button>
        </div>
      </div>
    </div>
    {#if live}<div class="prog"><i style:width="{pct}%"></i></div>{/if}
    {#if size === 'l'}
      <div class="next">
        <span class="lbl">{live ? 'Up next' : 'Recently played'}</span>
        {#each upnext as x, i (x.id + i)}
          <button class="nx" onclick={(e) => (e.stopPropagation(), live ? jump(mus.index + 1 + i) : playList(mlib.data.recent, i + 1))}>
            <img use:ytimg src={cover(x, 120)} alt="" loading="lazy" />
            <span><b>{x.title}</b><em>{byline(x)}</em></span>
          </button>
        {/each}
      </div>
    {/if}
  {/if}
</div>

<style>
  .mu {
    cursor: pointer;
    overflow: hidden;
    font-size: calc(var(--k) * 13px);
    color: #fff;
  }
  .bg {
    position: absolute;
    inset: -30%;
    width: 160%;
    height: 160%;
    object-fit: cover;
    filter: blur(28px) saturate(1.5) brightness(0.55);
    z-index: 0;
  }
  .shade {
    position: absolute;
    inset: 0;
    background: linear-gradient(to bottom, rgba(0, 0, 0, 0.05), rgba(0, 0, 0, 0.35));
  }
  .mu > :not(.bg):not(.shade) {
    position: relative;
  }
  .empty {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 4px;
    color: var(--text);
  }
  .empty span:last-child {
    color: var(--muted);
  }
  .ic {
    margin-bottom: 6px;
  }
  .art {
    flex: none;
    aspect-ratio: 1;
    border-radius: calc(var(--k) * 10px);
    overflow: hidden;
    background: rgba(255, 255, 255, 0.1);
    box-shadow: 0 8px 24px -10px rgba(0, 0, 0, 0.7);
  }
  .art img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .s .art {
    width: 56%;
  }
  .row {
    margin-top: auto;
    display: flex;
    align-items: flex-end;
    gap: 6px;
  }
  .tt,
  .info {
    min-width: 0;
    display: flex;
    flex-direction: column;
  }
  .tt {
    flex: 1;
  }
  b,
  em {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  b {
    font-weight: 650;
  }
  em {
    font-style: normal;
    color: rgba(255, 255, 255, 0.7);
  }
  .pp {
    display: grid;
    place-items: center;
    flex: none;
    width: calc(var(--k) * 34px);
    height: calc(var(--k) * 34px);
    border-radius: 50%;
    background: #fff;
    color: #000;
    font-size: calc(var(--k) * 14px);
    transition: transform 200ms var(--spring);
  }
  .pp:active {
    transform: scale(0.9);
  }
  .main {
    display: flex;
    gap: calc(var(--k) * 14px);
    align-items: center;
    min-height: 0;
  }
  .m .main {
    flex: 1;
  }
  .m .art {
    height: 100%;
    max-height: calc(var(--k) * 112px);
  }
  .l .art {
    width: 42%;
  }
  .info {
    flex: 1;
    gap: 1px;
  }
  .lbl {
    font-size: calc(var(--k) * 11px);
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: rgba(255, 255, 255, 0.6);
  }
  .info b {
    margin-top: 3px;
    font-size: calc(var(--k) * 15px);
  }
  .ctl {
    display: flex;
    align-items: center;
    gap: calc(var(--k) * 12px);
    margin-top: calc(var(--k) * 10px);
    font-size: calc(var(--k) * 16px);
  }
  .ctl button:not(.pp) {
    display: grid;
    color: #fff;
  }
  .ctl button:disabled {
    opacity: 0.4;
  }
  .prog {
    flex: none;
    height: calc(var(--k) * 4px);
    margin-top: calc(var(--k) * 10px);
    border-radius: 99px;
    background: rgba(255, 255, 255, 0.22);
    overflow: hidden;
  }
  .prog i {
    display: block;
    height: 100%;
    background: #fff;
    transition: width 300ms linear;
  }
  .next {
    margin-top: auto;
    display: flex;
    flex-direction: column;
    gap: calc(var(--k) * 4px);
  }
  .nx {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: calc(var(--k) * 4px);
    border-radius: calc(var(--k) * 10px);
    color: #fff;
    text-align: left;
  }
  .nx:hover {
    background: rgba(255, 255, 255, 0.1);
  }
  .nx img {
    width: calc(var(--k) * 38px);
    height: calc(var(--k) * 38px);
    border-radius: calc(var(--k) * 6px);
    object-fit: cover;
  }
  .nx span {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }
</style>
