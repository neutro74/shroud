<script>
  // A video in a list (Up next, search results, playlists): picture on the left, details beside it.
  import { nav, thumb, pic, ytimg } from '../../lib/youtube.svelte.js';
  import { ListVideo, X } from '@lucide/svelte';

  let { v, i = 0, big = false, active = false, n = null, onopen = null, onremove = null } = $props();
  const open = () => (onopen ? onopen(v) : v.kind === 'playlist' ? nav({ name: 'playlist', id: v.id }) : nav({ name: 'watch', id: v.id }));
</script>

<div class="row" class:big class:active style:--i={i}>
  {#if n != null}<span class="n">{n}</span>{/if}
  <button class="th" onclick={open} aria-label={v.title}>
    <img use:ytimg src={v.kind === 'playlist' ? (pic(v.thumb) ?? thumb(v.id)) : thumb(v.id)} alt="" loading="lazy" />
    {#if v.kind === 'playlist'}<span class="badge"><ListVideo size={12} /> {v.count || 'Playlist'}</span>{:else if v.live}<span class="badge lv">LIVE</span>{:else if v.duration}<span class="badge">{v.duration}</span>{/if}
  </button>
  <div class="tx">
    <button class="t" onclick={open}>{v.title}</button>
    <button class="c" onclick={() => v.channel?.id && nav({ name: 'channel', id: v.channel.id })}>
      {#if big && v.channel?.avatar}<img use:ytimg src={pic(v.channel.avatar)} alt="" />{/if}{v.channel?.name}
    </button>
    <span class="s">{[v.views, v.published].filter(Boolean).join(' · ')}</span>
  </div>
  {#if onremove}<button class="rm" onclick={() => onremove(v)} aria-label="Remove"><X size={15} /></button>{/if}
</div>

<style>
  .row {
    position: relative;
    display: flex;
    gap: 12px;
    padding: 6px;
    border-radius: 14px;
    transition: background var(--t);
    animation: rise 420ms var(--ease) both;
    animation-delay: calc(min(var(--i), 12) * 30ms);
  }
  @keyframes rise {
    from {
      opacity: 0;
      transform: translateY(8px);
    }
  }
  .row:hover,
  .row.active {
    background: var(--hover);
  }
  .n {
    align-self: center;
    width: 22px;
    flex: none;
    text-align: center;
    color: var(--faint);
    font-size: 13px;
    font-variant-numeric: tabular-nums;
  }
  .th {
    position: relative;
    width: 168px;
    flex: none;
    aspect-ratio: 16 / 9;
    border-radius: 10px;
    overflow: hidden;
    background: color-mix(in srgb, var(--text) 6%, transparent);
  }
  .big .th {
    width: min(360px, 40%);
    border-radius: 14px;
  }
  .th img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .badge {
    position: absolute;
    right: 6px;
    bottom: 6px;
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 1px 5px;
    border-radius: 5px;
    background: rgba(0, 0, 0, 0.8);
    color: #fff;
    font-size: 11.5px;
    font-weight: 600;
  }
  .badge.lv {
    background: #fff;
    color: #000;
  }
  .tx {
    min-width: 0;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 3px;
    padding-top: 2px;
  }
  .t {
    text-align: left;
    font-size: 13.5px;
    font-weight: 600;
    line-height: 1.35;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .big .t {
    font-size: 17px;
  }
  .c {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 12.5px;
    color: var(--muted);
  }
  .big .c {
    order: 3;
    margin-top: 8px;
  }
  .c img {
    width: 24px;
    height: 24px;
    border-radius: 50%;
  }
  .c:hover {
    color: var(--text);
  }
  .s {
    font-size: 12px;
    color: var(--faint);
  }
  .rm {
    position: absolute;
    top: 8px;
    right: 8px;
    display: grid;
    place-items: center;
    width: 28px;
    height: 28px;
    border-radius: 8px;
    color: var(--faint);
    opacity: 0;
    transition: opacity var(--t);
  }
  .row:hover .rm {
    opacity: 1;
  }
  .rm:hover {
    background: var(--hover);
    color: var(--text);
  }
</style>
