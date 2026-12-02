<script>
  import { ui } from '../../lib/state.svelte.js';
  // The video player. YouTube keeps picture and sound apart above 360p, so a <video> plays the picture and an <audio>
  // the sound, kept together. Veil's own controls; keys like YouTube's (Space/K, J/L, arrows, F, M, 0-9).
  import { fade, scale } from 'svelte/transition';
  import { stream, thumb, fmtTime } from '../../lib/youtube.svelte.js';
  import { Play, Pause, Volume2, Volume1, VolumeX, Maximize, Minimize, Settings2, PictureInPicture2, RotateCcw, SkipForward, Check, Loader } from '@lucide/svelte';

  let { video, start = 0, onprogress = () => {}, onended = () => {}, onnext = null } = $props();

  let box = $state();
  let vEl = $state();
  let aEl = $state();
  let playing = $state(false);
  let waiting = $state(true);
  let t = $state(0);
  let dur = $state(video.duration || 0);
  let buffered = $state(0);
  let vol = $state(Number(localStorage.getItem('shroud:yt-vol') ?? 1));
  let muted = $state(false);
  let rate = $state(1);
  let full = $state(false);
  let idle = $state(false);
  let menu = $state(null);
  let ended = $state(false);
  let flash = $state(null);

  // One stream per size: H.264 where the browser plays it, VP9 otherwise (and for sizes above 1080p).
  const probe = document.createElement('video');
  const avcOk = !!probe.canPlayType('video/mp4; codecs="avc1.4d401f"');
  const vp9Ok = !!probe.canPlayType('video/webm; codecs="vp9"');
  const sizes = $derived.by(() => {
    const out = [];
    for (const h of [...new Set(video.qualities.map((q) => q.height))]) {
      const opts = video.qualities.filter((q) => q.height === h);
      const q = (avcOk && opts.find((o) => o.codec === 'avc')) || (vp9Ok && opts.find((o) => o.codec === 'vp9')) || null;
      if (q) out.push(q);
    }
    return out;
  });
  // 720p by default (or the best below it); your choice is remembered.
  const pick = (want) => sizes.find((q) => q.height <= want) ?? sizes[sizes.length - 1];
  let quality = $state(pick(Number(localStorage.getItem('shroud:yt-q')) || 720));
  const src = $derived(quality ? stream(video.id, quality.itag) : null);
  const asrc = $derived(video.audio ? stream(video.id, video.audio) : null);

  $effect(() => {
    if (!vEl || !aEl) return;
    vEl.volume = 0;
    aEl.volume = vol;
    aEl.muted = muted;
    localStorage.setItem('shroud:yt-vol', String(vol));
  });
  $effect(() => {
    if (vEl) vEl.playbackRate = rate;
    if (aEl) aEl.playbackRate = rate;
  });

  // Picture leads; sound follows it.
  function syncAudio(force = false) {
    if (!aEl || !vEl) return;
    if (force || Math.abs(aEl.currentTime - vEl.currentTime) > 0.25) aEl.currentTime = vEl.currentTime;
  }
  function onPlaying() {
    waiting = false;
    playing = true;
    ended = false;
    syncAudio(true);
    aEl.play().catch(() => {});
  }
  function onPause() {
    playing = false;
    aEl?.pause();
  }
  function onWaiting() {
    waiting = true;
    aEl?.pause();
  }
  function onTime() {
    t = vEl.currentTime;
    if (vEl.buffered.length) buffered = vEl.buffered.end(vEl.buffered.length - 1);
    if (playing && !aEl.paused) syncAudio();
    progressTick();
  }
  let lastSave = 0;
  function progressTick() {
    if (Date.now() - lastSave > 5000) {
      lastSave = Date.now();
      onprogress(t, dur);
    }
  }
  function onMeta() {
    dur = vEl.duration || dur;
    if (pendingTime != null) {
      vEl.currentTime = pendingTime;
      pendingTime = null;
    }
    vEl.play().catch(() => (waiting = false));
  }
  let pendingTime = start || null;
  function toggle() {
    if (!vEl) return;
    if (ended) {
      vEl.currentTime = 0;
      ended = false;
    }
    if (vEl.paused) vEl.play().catch(() => {});
    else vEl.pause();
    show(vEl.paused ? 'pause' : 'play');
  }
  function seek(to) {
    if (!vEl) return;
    vEl.currentTime = Math.max(0, Math.min(dur - 0.5, to));
    syncAudio(true);
  }
  function setQuality(q) {
    menu = null;
    if (q.itag === quality.itag) return;
    pendingTime = vEl.currentTime;
    const was = !vEl.paused;
    quality = q;
    localStorage.setItem('shroud:yt-q', String(q.height));
    waiting = true;
    if (!was) queueMicrotask(() => vEl.pause());
  }
  function toggleFull() {
    if (document.fullscreenElement) document.exitFullscreen();
    else box.requestFullscreen?.().catch(() => {});
  }
  function pip() {
    if (document.pictureInPictureElement) document.exitPictureInPicture();
    else vEl.requestPictureInPicture?.().catch(() => {});
  }

  // Controls fade out while it plays and the pointer rests.
  let idleTimer;
  function wake() {
    idle = false;
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => playing && !menu && (idle = true), 2600);
  }
  function show(kind) {
    flash = { kind, k: Math.random() };
  }

  // The seek bar: drag or click; hovering shows the time there.
  let bar = $state();
  let hoverX = $state(null);
  let dragging = $state(false);
  const frac = (e) => {
    const r = bar.getBoundingClientRect();
    return Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
  };
  function barDown(e) {
    dragging = true;
    bar.setPointerCapture(e.pointerId);
    seek(frac(e) * dur);
  }
  function barMove(e) {
    hoverX = frac(e);
    if (dragging) seek(hoverX * dur);
  }

  function onKey(e) {
    if (e.target.closest?.('input, textarea, [contenteditable]') || e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key.toLowerCase();
    const acts = {
      ' ': toggle,
      k: toggle,
      j: () => (seek(t - 10), show('back')),
      l: () => (seek(t + 10), show('fwd')),
      arrowleft: () => (seek(t - 5), show('back')),
      arrowright: () => (seek(t + 5), show('fwd')),
      arrowup: () => ((vol = Math.min(1, vol + 0.1)), (muted = false), show('vol')),
      arrowdown: () => ((vol = Math.max(0, vol - 0.1)), show('vol')),
      f: toggleFull,
      m: () => (muted = !muted),
    };
    if (acts[k]) {
      e.preventDefault();
      acts[k]();
      wake();
    } else if (/^[0-9]$/.test(k)) {
      seek((Number(k) / 10) * dur);
      wake();
    }
  }
  const VolIcon = $derived(muted || vol === 0 ? VolumeX : vol < 0.5 ? Volume1 : Volume2);
</script>

<svelte:window onkeydown={(e) => ui.space === 'apps' && onKey(e)} />
<svelte:document onfullscreenchange={() => (full = document.fullscreenElement === box)} />

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div class="player" class:idle class:full bind:this={box} onpointermove={wake} onpointerleave={() => playing && !menu && (idle = true)}>
  {#key src}
    <!-- svelte-ignore a11y_media_has_caption -->
    <video bind:this={vEl} {src} poster={thumb(video.id, 'maxresdefault')} playsinline preload="auto" onloadedmetadata={onMeta} onplaying={onPlaying} onpause={onPause} onwaiting={onWaiting} onseeking={() => syncAudio(true)} ontimeupdate={onTime} onended={() => ((ended = true), (playing = false), onended())} onclick={toggle} ondblclick={toggleFull}></video>
  {/key}
  <audio bind:this={aEl} src={asrc} preload="auto"></audio>

  {#if waiting && !ended}
    <div class="spin" transition:fade={{ duration: 200 }}><Loader size={34} strokeWidth={1.6} /></div>
  {/if}
  {#if flash}
    {#key flash.k}
      <div class="flash" in:scale={{ start: 0.7, duration: 200 }} out:fade={{ duration: 400 }}>
        {#if flash.kind === 'play'}<Play size={26} fill="currentColor" />{:else if flash.kind === 'pause'}<Pause size={26} fill="currentColor" />{:else if flash.kind === 'back'}−5s / 10s{:else if flash.kind === 'fwd'}+5s / 10s{:else}{Math.round((muted ? 0 : vol) * 100)}%{/if}
      </div>
    {/key}
  {/if}
  {#if ended}
    <div class="end" transition:fade={{ duration: 250 }}>
      <button onclick={toggle}><RotateCcw size={18} /> Replay</button>
      {#if onnext}<button class="pri" onclick={onnext}><SkipForward size={18} /> Next video</button>{/if}
    </div>
  {/if}

  <div class="ctl">
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div class="bar" bind:this={bar} onpointerdown={barDown} onpointermove={barMove} onpointerup={() => (dragging = false)} onpointerleave={() => (hoverX = null)}>
      <div class="track">
        <span class="buf" style:width="{dur ? (buffered / dur) * 100 : 0}%"></span>
        <span class="fill" style:width="{dur ? (t / dur) * 100 : 0}%"></span>
        <span class="knob" style:left="{dur ? (t / dur) * 100 : 0}%"></span>
      </div>
      {#if hoverX != null}<span class="tipt" style:left="{hoverX * 100}%">{fmtTime(hoverX * dur)}</span>{/if}
    </div>
    <div class="row">
      <button onclick={toggle} aria-label={playing ? 'Pause' : 'Play'}>{#if playing}<Pause size={20} fill="currentColor" />{:else}<Play size={20} fill="currentColor" />{/if}</button>
      {#if onnext}<button onclick={onnext} aria-label="Next"><SkipForward size={18} /></button>{/if}
      <div class="vol">
        <button onclick={() => (muted = !muted)} aria-label="Mute"><VolIcon size={19} /></button>
        <input type="range" min="0" max="1" step="0.02" bind:value={vol} oninput={() => (muted = false)} style:--v="{(muted ? 0 : vol) * 100}%" />
      </div>
      <span class="time">{fmtTime(t)} / {fmtTime(dur)}</span>
      <span class="grow"></span>
      <div class="mw">
        <button onclick={() => (menu = menu ? null : 'main')} aria-label="Settings" class:on={menu}><Settings2 size={18} /></button>
        {#if menu}
          <div class="menu" transition:scale={{ start: 0.95, duration: 160 }}>
            {#if menu === 'main'}
              <button onclick={() => (menu = 'quality')}><span>Quality</span><em>{quality?.label}</em></button>
              <button onclick={() => (menu = 'speed')}><span>Speed</span><em>{rate === 1 ? 'Normal' : rate + '×'}</em></button>
            {:else if menu === 'quality'}
              {#each sizes as q (q.itag)}
                <button onclick={() => setQuality(q)}><span>{q.label}</span>{#if q.itag === quality.itag}<Check size={14} />{/if}</button>
              {/each}
            {:else}
              {#each [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2] as r (r)}
                <button onclick={() => ((rate = r), (menu = null))}><span>{r === 1 ? 'Normal' : r + '×'}</span>{#if r === rate}<Check size={14} />{/if}</button>
              {/each}
            {/if}
          </div>
        {/if}
      </div>
      <button onclick={pip} aria-label="Picture in picture"><PictureInPicture2 size={18} /></button>
      <button onclick={toggleFull} aria-label="Full screen">{#if full}<Minimize size={18} />{:else}<Maximize size={18} />{/if}</button>
    </div>
  </div>
</div>

<style>
  .player {
    position: relative;
    width: 100%;
    aspect-ratio: 16 / 9;
    max-height: calc(100vh - 160px);
    border-radius: 18px;
    overflow: hidden;
    background: #000;
    color: #fff;
    user-select: none;
  }
  .player.full {
    border-radius: 0;
    max-height: none;
  }
  .player.idle {
    cursor: none;
  }
  video {
    width: 100%;
    height: 100%;
    display: block;
    object-fit: contain;
    background: #000;
  }
  audio {
    display: none;
  }
  .spin {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    pointer-events: none;
  }
  .spin :global(svg) {
    animation: rot 1s linear infinite;
    opacity: 0.85;
  }
  @keyframes rot {
    to {
      transform: rotate(360deg);
    }
  }
  .flash {
    position: absolute;
    left: 50%;
    top: 50%;
    translate: -50% -50%;
    display: grid;
    place-items: center;
    min-width: 72px;
    height: 72px;
    padding: 0 18px;
    border-radius: 36px;
    background: rgba(0, 0, 0, 0.55);
    font-weight: 600;
    pointer-events: none;
  }
  .end {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    background: rgba(0, 0, 0, 0.55);
  }
  .end button {
    display: flex;
    align-items: center;
    gap: 8px;
    height: 42px;
    padding: 0 18px;
    border-radius: 14px;
    background: rgba(255, 255, 255, 0.15);
    color: #fff;
    font-weight: 600;
  }
  .end button.pri {
    background: #fff;
    color: #000;
  }
  .ctl {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    padding: 40px 16px 10px;
    background: linear-gradient(transparent, rgba(0, 0, 0, 0.75));
    transition: opacity 300ms var(--ease);
  }
  .idle .ctl {
    opacity: 0;
  }
  .bar {
    position: relative;
    height: 16px;
    display: flex;
    align-items: center;
    cursor: pointer;
  }
  .track {
    position: relative;
    width: 100%;
    height: 3px;
    border-radius: 2px;
    background: rgba(255, 255, 255, 0.22);
    transition: height 160ms;
  }
  .bar:hover .track {
    height: 5px;
  }
  .buf,
  .fill {
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    border-radius: inherit;
  }
  .buf {
    background: rgba(255, 255, 255, 0.3);
  }
  .fill {
    background: #fff;
  }
  .knob {
    position: absolute;
    top: 50%;
    width: 13px;
    height: 13px;
    margin: -6.5px 0 0 -6.5px;
    border-radius: 50%;
    background: #fff;
    transform: scale(0);
    transition: transform 160ms var(--spring);
  }
  .bar:hover .knob {
    transform: scale(1);
  }
  .tipt {
    position: absolute;
    bottom: 20px;
    translate: -50% 0;
    padding: 3px 8px;
    border-radius: 7px;
    background: rgba(0, 0, 0, 0.75);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    pointer-events: none;
  }
  .row {
    display: flex;
    align-items: center;
    gap: 4px;
    margin-top: 4px;
  }
  .row button {
    display: grid;
    place-items: center;
    width: 38px;
    height: 38px;
    border-radius: 50%;
    color: #fff;
    transition: background 160ms;
  }
  .row button:hover,
  .row button.on {
    background: rgba(255, 255, 255, 0.14);
  }
  .vol {
    display: flex;
    align-items: center;
  }
  .vol input {
    width: 0;
    opacity: 0;
    transition:
      width 240ms var(--ease),
      opacity 200ms;
    -webkit-appearance: none;
    appearance: none;
    height: 3px;
    border-radius: 2px;
    background: linear-gradient(90deg, #fff var(--v), rgba(255, 255, 255, 0.25) var(--v));
  }
  .vol:hover input,
  .vol input:focus {
    width: 80px;
    opacity: 1;
    margin: 0 8px 0 2px;
  }
  .vol input::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: #fff;
  }
  .vol input::-moz-range-thumb {
    width: 12px;
    height: 12px;
    border: 0;
    border-radius: 50%;
    background: #fff;
  }
  .time {
    margin-left: 6px;
    font-size: 13px;
    font-variant-numeric: tabular-nums;
    opacity: 0.9;
  }
  .grow {
    flex: 1;
  }
  .mw {
    position: relative;
  }
  .menu {
    position: absolute;
    right: 0;
    bottom: 46px;
    min-width: 200px;
    max-height: 300px;
    overflow-y: auto;
    padding: 6px;
    border-radius: 16px;
    background: rgba(20, 20, 24, 0.92);
    backdrop-filter: blur(16px);
    transform-origin: bottom right;
  }
  .menu button {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    height: 38px;
    padding: 0 12px;
    border-radius: 10px;
    font-size: 13.5px;
  }
  .menu button:hover {
    background: rgba(255, 255, 255, 0.1);
  }
  .menu em {
    font-style: normal;
    opacity: 0.6;
  }
</style>
