<script>
  // The bar along the bottom of Music: what's playing, the controls and the seek bar, the queue, lyrics and volume.
  import { fade } from 'svelte/transition';
  import { mus, current, toggle, next, prev, seek, setVolume, toggleMute, toggleShuffle, cycleRepeat, isLiked, toggleLike, cover, go, fmt } from '../../lib/music.svelte.js';
  import { ytimg } from '../../lib/youtube.svelte.js';
  import { tip } from '../../lib/tooltip.js';
  import { Play, Pause, SkipBack, SkipForward, Shuffle, Repeat, Repeat1, Heart, ListMusic, MicVocal, Volume2, Volume1, VolumeX, Maximize2 } from '@lucide/svelte';

  const s = $derived(current());
  let drag = $state(null);
  let bar = $state();
  const pos = $derived(drag ?? mus.time);
  const pct = $derived(mus.duration ? Math.min(100, (pos / mus.duration) * 100) : 0);
  let hover = $state(null);
  function at(e) {
    const r = bar.getBoundingClientRect();
    return Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * (mus.duration || 0);
  }
  function down(e) {
    bar.setPointerCapture(e.pointerId);
    drag = at(e);
  }
  function move(e) {
    hover = { t: at(e), x: e.clientX - bar.getBoundingClientRect().left };
    if (drag != null) drag = at(e);
  }
  function up() {
    if (drag != null) seek(drag);
    drag = null;
  }
</script>

<div class="pb" class:idle={!s}>
  <div class="now">
    {#if s}
      <button class="art" onclick={() => (mus.full = true)} use:tip={'Now playing'}>
        {#key s.id}<img use:ytimg src={cover(s, 120)} alt="" in:fade={{ duration: 250 }} />{/key}
        <span class="ex"><Maximize2 size={14} /></span>
      </button>
      <div class="tt">
        <b>{s.title}</b>
        <span>{#each s.artists as a, i (i)}{#if i}, {/if}{#if a.id}<button onclick={() => go({ name: 'artist', id: a.id })}>{a.name}</button>{:else}{a.name}{/if}{/each}</span>
      </div>
      <button class="ic lk" class:on={isLiked(s.id)} onclick={() => toggleLike(s)} use:tip={isLiked(s.id) ? 'Remove from Liked' : 'Like'}><Heart size={16} fill={isLiked(s.id) ? 'currentColor' : 'none'} /></button>
    {:else}
      <span class="hint">Pick something to play</span>
    {/if}
  </div>

  <div class="mid">
    <div class="ctl">
      <button class="ic" class:on={mus.shuffle} onclick={toggleShuffle} use:tip={mus.shuffle ? 'Shuffle on' : 'Shuffle'}><Shuffle size={16} /></button>
      <button class="ic" onclick={prev} use:tip={'Previous'}><SkipBack size={18} fill="currentColor" /></button>
      <button class="big" class:busy={mus.buffering && mus.playing} onclick={toggle} aria-label={mus.playing ? 'Pause' : 'Play'}>
        {#if mus.playing}<Pause size={18} fill="currentColor" />{:else}<Play size={18} fill="currentColor" />{/if}
      </button>
      <button class="ic" onclick={() => next()} use:tip={'Next'}><SkipForward size={18} fill="currentColor" /></button>
      <button class="ic" class:on={mus.repeat !== 'off'} onclick={cycleRepeat} use:tip={mus.repeat === 'one' ? 'Repeating this song' : mus.repeat === 'all' ? 'Repeating the queue' : 'Repeat'}>{#if mus.repeat === 'one'}<Repeat1 size={16} />{:else}<Repeat size={16} />{/if}</button>
    </div>
    <div class="seek">
      <span>{fmt(pos)}</span>
      <!-- svelte-ignore a11y_no_static_element_interactions -->
      <div class="bar" bind:this={bar} onpointerdown={down} onpointermove={move} onpointerup={up} onpointerleave={() => (hover = null)}>
        <div class="track"><div class="fill" style:width="{pct}%"></div></div>
        <div class="knob" style:left="{pct}%"></div>
        {#if hover && mus.duration}<span class="hov" style:left="{hover.x}px">{fmt(hover.t)}</span>{/if}
      </div>
      <span>{fmt(mus.duration)}</span>
    </div>
  </div>

  <div class="end">
    <button class="ic" class:on={mus.panel === 'lyrics'} onclick={() => (mus.panel = mus.panel === 'lyrics' ? null : 'lyrics')} use:tip={'Lyrics'}><MicVocal size={16} /></button>
    <button class="ic" class:on={mus.panel === 'queue'} onclick={() => (mus.panel = mus.panel === 'queue' ? null : 'queue')} use:tip={'Queue'}><ListMusic size={17} /></button>
    <button class="ic" onclick={toggleMute} use:tip={mus.muted ? 'Unmute' : 'Mute'}>
      {#if mus.muted || mus.volume === 0}<VolumeX size={17} />{:else if mus.volume < 0.5}<Volume1 size={17} />{:else}<Volume2 size={17} />{/if}
    </button>
    <input class="vol" type="range" min="0" max="1" step="0.01" value={mus.muted ? 0 : mus.volume} oninput={(e) => setVolume(+e.currentTarget.value)} style:--v="{(mus.muted ? 0 : mus.volume) * 100}%" aria-label="Volume" />
  </div>
</div>

<style>
  .pb {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr) minmax(0, 1fr);
    align-items: center;
    gap: 16px;
    height: 84px;
    padding: 0 20px;
    background: color-mix(in srgb, var(--text) 2.5%, transparent);
  }
  .now {
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
  }
  .art {
    position: relative;
    flex: none;
    width: 54px;
    height: 54px;
    border-radius: 9px;
    overflow: hidden;
    background: color-mix(in srgb, var(--text) 7%, transparent);
  }
  .art img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .ex {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    background: rgba(0, 0, 0, 0.45);
    color: #fff;
    opacity: 0;
    transition: opacity var(--t-fast);
  }
  .art:hover .ex {
    opacity: 1;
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
    font-weight: 600;
  }
  .tt span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 12.5px;
    color: var(--muted);
  }
  .tt button {
    color: inherit;
  }
  .tt button:hover {
    color: var(--text);
    text-decoration: underline;
  }
  .hint {
    font-size: 13px;
    color: var(--faint);
  }
  .mid {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
  }
  .ctl {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .ic {
    position: relative;
    display: grid;
    place-items: center;
    width: 34px;
    height: 34px;
    border-radius: 50%;
    color: var(--muted);
    transition:
      color var(--t-fast),
      background var(--t-fast),
      transform 200ms var(--spring);
  }
  .ic:hover {
    color: var(--text);
  }
  .ic:active {
    transform: scale(0.9);
  }
  .ic.on {
    color: var(--text);
  }
  .ic.on::after {
    content: '';
    position: absolute;
    bottom: 2px;
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: var(--text);
  }
  .lk.on::after {
    display: none;
  }
  .big {
    position: relative;
    display: grid;
    place-items: center;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: var(--text);
    color: var(--bg);
    transition: transform 220ms var(--spring);
  }
  .big:hover {
    transform: scale(1.06);
  }
  .big:active {
    transform: scale(0.94);
  }
  .big.busy::before {
    content: '';
    position: absolute;
    inset: -4px;
    border-radius: 50%;
    border: 2px solid transparent;
    border-top-color: var(--text);
    animation: spin 800ms linear infinite;
  }
  @keyframes spin {
    to {
      transform: rotate(1turn);
    }
  }
  .seek {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    max-width: 600px;
    font-size: 11.5px;
    color: var(--faint);
    font-variant-numeric: tabular-nums;
  }
  .seek > span {
    width: 38px;
    text-align: center;
  }
  .bar {
    position: relative;
    flex: 1;
    height: 16px;
    display: flex;
    align-items: center;
    cursor: pointer;
    touch-action: none;
  }
  .track {
    width: 100%;
    height: 4px;
    border-radius: 99px;
    background: color-mix(in srgb, var(--text) 14%, transparent);
    overflow: hidden;
    transition: height 160ms;
  }
  .bar:hover .track {
    height: 6px;
  }
  .fill {
    height: 100%;
    background: var(--text);
  }
  .knob {
    position: absolute;
    width: 12px;
    height: 12px;
    margin-left: -6px;
    border-radius: 50%;
    background: var(--text);
    opacity: 0;
    transition: opacity 160ms;
  }
  .bar:hover .knob {
    opacity: 1;
  }
  .hov {
    position: absolute;
    bottom: 18px;
    translate: -50% 0;
    padding: 2px 6px;
    border-radius: 6px;
    background: var(--raised, var(--surface));
    color: var(--text);
    pointer-events: none;
  }
  .end {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 4px;
  }
  .vol {
    width: 100px;
    height: 4px;
    appearance: none;
    border-radius: 99px;
    background: linear-gradient(to right, var(--text) var(--v), color-mix(in srgb, var(--text) 14%, transparent) var(--v));
    cursor: pointer;
  }
  .vol::-webkit-slider-thumb {
    appearance: none;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: var(--text);
  }
  .vol::-moz-range-thumb {
    width: 12px;
    height: 12px;
    border: 0;
    border-radius: 50%;
    background: var(--text);
  }
  .idle .mid,
  .idle .end {
    opacity: 0.4;
    pointer-events: none;
  }
</style>
