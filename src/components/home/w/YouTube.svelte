<script>
  // Continue watching: the video you stopped part-way through, with how far you got (and more, when large).
  import { lib, thumb, ytimg, openVideo } from '../../../lib/youtube.svelte.js';
  import { go } from '../../../lib/shards.js';
  import { TvMinimalPlay, Play } from '@lucide/svelte';

  let { size } = $props();
  const list = $derived(lib.data.history.filter((h) => h.dur && h.t > 10 && h.t < h.dur - 15).slice(0, size === 'l' ? 4 : 1));
  const all = $derived(list.length ? list : lib.data.history.slice(0, size === 'l' ? 4 : 1));
  const top = $derived(all[0]);
  const open = (h) => (go('apps'), openVideo(h.video.id, h.t || 0));
</script>

<div class="wg yt {size}">
  {#if !top}
    <div class="empty"><TvMinimalPlay size="1.6em" /><b>Continue watching</b><span>Videos you start show up here.</span></div>
  {:else}
    <button class="hero" onclick={() => open(top)}>
      <img use:ytimg src={thumb(top.video.id, 'hqdefault')} alt="" />
      <span class="shade"></span>
      <span class="play"><Play size="1em" fill="currentColor" /></span>
      <span class="meta"><span class="lbl">{top.t ? 'Continue watching' : 'Watched last'}</span><b>{top.video.title}</b><em>{top.video.channel?.name}</em></span>
      {#if top.dur}<span class="prog"><i style:width="{(top.t / top.dur) * 100}%"></i></span>{/if}
    </button>
    {#if size === 'l'}
      <div class="more">
        {#each all.slice(1) as h (h.video.id)}
          <button class="it" onclick={() => open(h)}>
            <span class="th"><img use:ytimg src={thumb(h.video.id)} alt="" loading="lazy" />{#if h.dur}<i style:width="{(h.t / h.dur) * 100}%"></i>{/if}</span>
            <span class="tx"><b>{h.video.title}</b><em>{h.video.channel?.name}</em></span>
          </button>
        {/each}
      </div>
    {/if}
  {/if}
</div>

<style>
  .yt {
    padding: 0 !important;
    overflow: hidden;
    font-size: calc(var(--k) * 13px);
  }
  .empty {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 4px;
    padding: calc(var(--k) * 16px);
  }
  .empty span {
    color: var(--muted);
  }
  .hero {
    position: relative;
    flex: 1;
    min-height: 0;
    display: block;
    overflow: hidden;
    text-align: left;
    color: #fff;
  }
  .l .hero {
    flex: none;
    height: 55%;
  }
  .hero img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 600ms var(--ease);
  }
  .hero:hover img {
    transform: scale(1.04);
  }
  .shade {
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.05) 70%);
  }
  .play {
    position: absolute;
    top: calc(var(--k) * 12px);
    right: calc(var(--k) * 12px);
    display: grid;
    place-items: center;
    width: calc(var(--k) * 34px);
    height: calc(var(--k) * 34px);
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.92);
    color: #000;
    font-size: calc(var(--k) * 14px);
  }
  .meta {
    position: absolute;
    left: calc(var(--k) * 14px);
    right: calc(var(--k) * 14px);
    bottom: calc(var(--k) * 16px);
    display: flex;
    flex-direction: column;
  }
  .lbl {
    font-size: calc(var(--k) * 11px);
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    opacity: 0.7;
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
    opacity: 0.75;
  }
  .prog {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: calc(var(--k) * 4px);
    background: rgba(255, 255, 255, 0.25);
  }
  .prog i,
  .th i {
    display: block;
    height: 100%;
    background: #fff;
  }
  .more {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-evenly;
    padding: calc(var(--k) * 6px) calc(var(--k) * 10px);
  }
  .it {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: calc(var(--k) * 4px);
    border-radius: calc(var(--k) * 10px);
    text-align: left;
  }
  .it:hover {
    background: var(--hover);
  }
  .th {
    position: relative;
    flex: none;
    width: calc(var(--k) * 86px);
    aspect-ratio: 16 / 9;
    border-radius: calc(var(--k) * 7px);
    overflow: hidden;
    background: color-mix(in srgb, var(--text) 8%, transparent);
  }
  .th img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .th i {
    position: absolute;
    left: 0;
    bottom: 0;
    height: 3px;
  }
  .tx {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }
  .tx em {
    color: var(--muted);
    opacity: 1;
  }
</style>
