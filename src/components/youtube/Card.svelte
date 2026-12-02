<script>
  // A video in a grid: picture, length, title, channel, views and age. Watch later from the corner.
  import { nav, thumb, pic, ytimg, toggleIn, inList, resumeAt } from '../../lib/youtube.svelte.js';
  import { tip } from '../../lib/tooltip.js';
  import { Clock, Check, ListVideo } from '@lucide/svelte';

  let { v, i = 0, compact = false } = $props();
  const later = $derived(inList('later', v.id));
  const at = $derived(v.kind === 'playlist' ? 0 : resumeAt(v.id));
  const durS = $derived(v.duration ? v.duration.split(':').reduce((a, b) => a * 60 + Number(b), 0) : 0);
  const open = () => (v.kind === 'playlist' ? nav({ name: 'playlist', id: v.id }) : nav({ name: 'watch', id: v.id }));
</script>

<div class="card" class:compact style:--i={i}>
  <button class="th" onclick={open} aria-label={v.title}>
    <img use:ytimg src={v.kind === 'playlist' ? (pic(v.thumb) ?? thumb(v.id)) : thumb(v.id)} alt="" loading="lazy" />
    {#if v.kind === 'playlist'}
      <span class="badge pl"><ListVideo size={13} /> {v.count || 'Playlist'}</span>
    {:else if v.live}
      <span class="badge live">LIVE</span>
    {:else if v.duration}
      <span class="badge">{v.duration}</span>
    {/if}
    {#if at && durS}<span class="prog" style:width="{(at / durS) * 100}%"></span>{/if}
  </button>
  {#if v.kind !== 'playlist'}
    <button class="later" class:on={later} use:tip={later ? 'In Watch later' : 'Watch later'} onclick={() => toggleIn('later', v)}>{#if later}<Check size={15} />{:else}<Clock size={15} />{/if}</button>
  {/if}
  <div class="meta">
    {#if !compact && v.channel?.avatar}
      <button class="av" onclick={() => v.channel.id && nav({ name: 'channel', id: v.channel.id })} aria-label={v.channel.name}><img use:ytimg src={pic(v.channel.avatar)} alt="" loading="lazy" /></button>
    {/if}
    <div class="tx">
      <button class="t" onclick={open}>{v.title}</button>
      <button class="c" onclick={() => v.channel?.id && nav({ name: 'channel', id: v.channel.id })}>{v.channel?.name}</button>
      <span class="s">{[v.views, v.published].filter(Boolean).join(' · ')}</span>
    </div>
  </div>
</div>

<style>
  .card {
    position: relative;
    min-width: 0;
    animation: rise 460ms var(--ease) both;
    animation-delay: calc(min(var(--i), 12) * 35ms);
  }
  @keyframes rise {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
  }
  .th {
    position: relative;
    display: block;
    width: 100%;
    aspect-ratio: 16 / 9;
    border-radius: 14px;
    overflow: hidden;
    background: color-mix(in srgb, var(--text) 6%, transparent);
  }
  .th img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 500ms var(--ease);
  }
  .card:hover .th img {
    transform: scale(1.04);
  }
  .badge {
    position: absolute;
    right: 8px;
    bottom: 8px;
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 2px 6px;
    border-radius: 6px;
    background: rgba(0, 0, 0, 0.8);
    color: #fff;
    font-size: 12px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }
  .badge.live {
    background: #fff;
    color: #000;
  }
  .prog {
    position: absolute;
    left: 0;
    bottom: 0;
    height: 3px;
    background: #fff;
  }
  .later {
    position: absolute;
    top: 8px;
    right: 8px;
    display: grid;
    place-items: center;
    width: 30px;
    height: 30px;
    border-radius: 9px;
    background: rgba(0, 0, 0, 0.7);
    color: #fff;
    opacity: 0;
    transform: scale(0.9);
    transition:
      opacity 200ms,
      transform 220ms var(--spring);
  }
  .card:hover .later,
  .later.on {
    opacity: 1;
    transform: none;
  }
  .meta {
    display: flex;
    gap: 11px;
    margin-top: 11px;
  }
  .av {
    width: 36px;
    height: 36px;
    flex: none;
    border-radius: 50%;
    overflow: hidden;
    background: color-mix(in srgb, var(--text) 8%, transparent);
  }
  .av img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .tx {
    min-width: 0;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 2px;
  }
  .t {
    text-align: left;
    font-size: 14.5px;
    font-weight: 600;
    line-height: 1.35;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .compact .t {
    font-size: 13.5px;
  }
  .c {
    margin-top: 3px;
    font-size: 13px;
    color: var(--muted);
    text-align: left;
  }
  .c:hover {
    color: var(--text);
  }
  .s {
    font-size: 12.5px;
    color: var(--faint);
  }
</style>
