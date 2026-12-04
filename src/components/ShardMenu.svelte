<script>
  // The Shards menu: rest the pointer on the bottom edge (or press Alt+`) and a panel rises from it, with the
  // six Shards in a grid and quick actions in the bar beneath. A faint handle marks where it lives.
  import { untrack } from 'svelte';
  import { fly, fade, scale } from 'svelte/transition';
  import { cubicOut } from 'svelte/easing';
  import { ui, settings } from '../lib/state.svelte.js';
  import { SHARDS, go, openApp, openSettings } from '../lib/shards.js';
  import { account } from '../lib/account.svelte.js';
  import { chat } from '../lib/chat.svelte.js';
  import { toggleCloak } from '../lib/cloak.svelte.js';
  import { voice, leaveVoice } from '../lib/voice.svelte.js';
  import Avatar from './profile/Avatar.svelte';
  import EdgePanel from './ui/EdgePanel.svelte';
  import Status from './profile/Status.svelte';
  import { slide } from 'svelte/transition';
  import { updateMe, logout } from '../lib/account.svelte.js';
  import { Ghost, Sparkles, PhoneOff, X, ChevronUp, ChevronLeft, Palette, LogOut, Plus, Maximize, Minimize, Sun, Moon, Mic, MicOff, Settings2 } from '@lucide/svelte';
  import { newTab } from '../lib/tabs.svelte.js';
  import { setMuted } from '../lib/voice.svelte.js';
  import { tip } from '../lib/tooltip.js';
  import { notes, center } from '../lib/notes.svelte.js';
  import { Bell } from '@lucide/svelte';
  import QuickAsk from './QuickAsk.svelte';
  import { mus, current as nowSong, toggle as playPause, next as nextSong, prev as prevSong, cover, byline } from '../lib/music.svelte.js';
  import { discord } from '../lib/discord.svelte.js';
  import { ytimg } from '../lib/youtube.svelte.js';
  import { Play, Pause, SkipBack, SkipForward } from '@lucide/svelte';

  let open = $state(false);
  // A virtual machine's desktop has its taskbar where the edge and dots are: they step aside (its tray's Veil
  // button and Alt+` open this instead).
  const aside = $derived(ui.space === 'vms' && ui.vm === 'desktop');
  let asked = ui.shardsAsk;
  $effect(() => {
    if (ui.shardsAsk === asked) return;
    asked = ui.shardsAsk;
    untrack(() => (open = !open));
  });
  const unreadNotes = $derived(notes.list.filter((n) => !n.read).length);
  let timer;
  const shards = $derived(SHARDS.filter((s) => !s.feature || account.features?.[s.feature] !== false));
  const alerts = $derived(Object.entries(chat.unread).filter(([id, u]) => u.mention || id.startsWith('d_')).reduce((n, [, u]) => n + u.n, 0));
  const me = $derived(account.user);
  const st = $derived(me?.profile?.status === 'invisible' ? 'offline' : me?.profile?.status || 'online');

  let you = $state(false);
  let asking = $state(false);
  // Leaving the assistant makes the panel shorter, which can leave the pointer above it: until it comes back over
  // the panel, moving away doesn't close the menu.
  let settling = false;
  let wasAsking = false;
  $effect(() => {
    if (wasAsking && !asking && open) settling = true;
    wasAsking = asking;
  });
  const here = $derived(Math.max(0, shards.findIndex((s) => s.id === ui.space)));
  let full = $state(!!document.fullscreenElement);
  const STATUSES = [['online', 'Online'], ['idle', 'Idle'], ['dnd', 'Busy'], ['invisible', 'Invisible']];
  const dark = $derived(settings.theme !== 'light');
  function toggleFull() {
    if (document.fullscreenElement) document.exitFullscreen?.();
    else document.documentElement.requestFullscreen?.().catch(() => {});
  }
  async function setStatus(v) {
    if (me) me.profile.status = v;
    updateMe({ profile: { status: v } }).catch(() => {});
  }
  $effect(() => {
    if (!open) (you = false), (asking = false);
  });

  // Scrolling over the handle steps through the Shards, one per notch (a trackpad's flood of small deltas counts once).
  let wheelLock = 0;
  let wheelSum = 0;
  function wheel(e) {
    e.preventDefault();
    // Scrolling means switching, not opening the menu.
    if (!open) clearTimeout(timer);
    const d = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    wheelSum += d;
    if (Date.now() < wheelLock || Math.abs(wheelSum) < 30) return;
    const next = Math.max(0, Math.min(shards.length - 1, here + Math.sign(wheelSum)));
    wheelSum = 0;
    wheelLock = Date.now() + 260;
    if (next !== here) go(shards[next].id);
  }
  function show() {
    settling = false;
    clearTimeout(timer);
    open = true;
  }
  // The hot edge is only the middle of the bottom, under the handle, and the pointer has to rest there a moment:
  // passing over it (to a scrollbar, a taskbar, a corner) doesn't open the menu.
  function dwell() {
    clearTimeout(timer);
    timer = setTimeout(show, 140);
  }
  function hideSoon(ms = 280) {
    clearTimeout(timer);
    // While you're asking something, it stays until you close it.
    if (asking || settling) return;
    timer = setTimeout(() => (open = false), ms);
  }
  // The panel's height follows what's in it, smoothly (the Shards, or the assistant).
  function autoheight(node) {
    const inner = node.firstElementChild;
    const fit = () => (node.style.height = inner.offsetHeight + 'px');
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(inner);
    return { destroy: () => ro.disconnect() };
  }
  function pick(id) {
    go(id);
    open = false;
  }
  function onKey(e) {
    if (e.altKey && e.code === 'Backquote') {
      e.preventDefault();
      open = !open;
      return;
    }
    if (e.altKey && e.shiftKey && !e.ctrlKey) {
      const n = /^Digit([1-6])$/.exec(e.code);
      if (n && shards[Number(n[1]) - 1]) {
        e.preventDefault();
        pick(shards[Number(n[1]) - 1].id);
      }
    }
    if (open && e.key === 'Escape') {
      if (asking) asking = false;
      else open = false;
    }
  }
</script>

<svelte:window onkeydown={onKey} />
<svelte:document onfullscreenchange={() => (full = !!document.fullscreenElement)} />

{#if !aside}
  <div class="edge" onpointerenter={dwell} onpointerleave={() => clearTimeout(timer)} onclick={show} onwheel={wheel} role="presentation"></div>
{/if}
{#if !open && !aside}
  <button class="dots" onclick={show} onwheel={wheel} aria-label="Shards" transition:fade={{ duration: 200 }}>
    {#each shards as sh, i (sh.id)}<i class:on={i === here}></i>{/each}
  </button>
{/if}

{#if open}
  <div class="scrim" transition:fade={{ duration: 240 }} onpointerdown={() => (open = false)} role="presentation"></div>
  <EdgePanel edge="bottom" radius={28} class={asking ? 'shards-panel asking' : 'shards-panel'} label="Shards" onpointerenter={show} onpointerleave={() => hideSoon()}>
    <div class="sizer" use:autoheight>
    <div class="inner">
      {#if asking}
        <div class="pane" in:fade={{ duration: 240, delay: 110 }} out:fade={{ duration: 130 }}>
          <QuickAsk onback={() => (asking = false)} onexpand={() => ((open = false), openApp('ai'))} />
        </div>
      {:else}
      <div class="pane" in:fade={{ duration: 240, delay: 110 }} out:fade={{ duration: 130 }}>
      <div class="grid">
        {#each shards as s, i (s.id)}
          <button class="tile" class:on={ui.space === s.id} style:--i={i} onclick={() => pick(s.id)}>
            <s.icon size={26} strokeWidth={1.5} />
            <span>{s.label}</span>
            {#if s.id === 'chat' && alerts}<i class="badge" in:scale>{alerts > 9 ? '9+' : alerts}</i>{/if}
            {#if s.id === 'apps' && discord.unread}<i class="badge" in:scale use:tip={'Unread in Discord'}>{discord.unread > 9 ? '9+' : discord.unread}</i>{/if}
          </button>
        {/each}
      </div>
      {#if nowSong()}
        {@const song = nowSong()}
        <div class="np" in:fly={{ y: 8, duration: 300, delay: 120, easing: cubicOut }}>
          <button class="npi" onclick={() => ((open = false), openApp('music'))} use:tip={'Open Music'}>
            {#key song.id}<img use:ytimg src={cover(song, 120)} alt="" in:fade={{ duration: 250 }} />{/key}
            <span><b>{song.title}</b><em>{byline(song)}</em></span>
          </button>
          <button class="ib sm" onclick={prevSong} use:tip={'Previous'}><SkipBack size={15} fill="currentColor" /></button>
          <button class="ib sm pp" onclick={playPause} aria-label={mus.playing ? 'Pause' : 'Play'}>{#if mus.playing}<Pause size={15} fill="currentColor" />{:else}<Play size={15} fill="currentColor" />{/if}</button>
          <button class="ib sm" onclick={() => nextSong()} use:tip={'Next'}><SkipForward size={15} fill="currentColor" /></button>
          <span class="npbar"><i style:width="{mus.duration ? (mus.time / mus.duration) * 100 : 0}%"></i></span>
        </div>
      {/if}
      <!-- One centred row: quick actions, or (from your picture) your status, profile and sign out. -->
      <div class="row-wrap">
        {#if you && me}
          <div class="row" in:fly={{ y: 8, duration: 240, easing: cubicOut }}>
            <button class="ib" onclick={() => (you = false)} use:tip={'Back'}><ChevronLeft size={17} strokeWidth={1.8} /></button>
            {#each STATUSES as [v, label] (v)}
              <button class="ib st" class:lit={(me.profile?.status || 'online') === v} onclick={() => setStatus(v)} use:tip={label}><Status status={v} size={12} /></button>
            {/each}
            <button class="ib" use:tip={'Edit profile'} onclick={() => ((open = false), openSettings('profile'))}><Palette size={17} strokeWidth={1.7} /></button>
            <button class="ib bad" use:tip={'Sign out'} onclick={logout}><LogOut size={17} strokeWidth={1.7} /></button>
          </div>
        {:else}
          <div class="row" in:fly={{ y: 8, duration: 240, easing: cubicOut }}>
            <button class="ib" use:tip={'New tab'} onclick={() => ((open = false), newTab(), go('browse'))}><Plus size={18} strokeWidth={1.7} /></button>
            <button class="ib" use:tip={'Ask the assistant'} onclick={() => (asking = true)}><Sparkles size={17} strokeWidth={1.7} /></button>
            <button class="ib" class:lit={settings.cloak.enabled} use:tip={settings.cloak.enabled ? 'Cloak on' : 'Cloak off'} onclick={toggleCloak}><Ghost size={17} strokeWidth={1.7} /></button>
            <button class="ib" use:tip={full ? 'Leave full screen' : 'Full screen'} onclick={toggleFull}>{#if full}<Minimize size={17} strokeWidth={1.7} />{:else}<Maximize size={17} strokeWidth={1.7} />{/if}</button>
            <button class="ib" use:tip={dark ? 'Light theme' : 'Dark theme'} onclick={() => (settings.theme = dark ? 'light' : 'dark')}>{#if dark}<Sun size={17} strokeWidth={1.7} />{:else}<Moon size={17} strokeWidth={1.7} />{/if}</button>
            <button class="ib" class:lit={ui.space === 'settings'} use:tip={{ label: 'Settings', keys: 'Ctrl+,' }} onclick={() => ((open = false), openSettings())}><Settings2 size={17} strokeWidth={1.7} /></button>
            <button class="ib bell" class:lit={center.open} use:tip={{ label: 'Notifications', keys: 'Alt+N' }} onclick={() => ((open = false), (center.open = true))}>
              <Bell size={17} strokeWidth={1.7} />
              {#if unreadNotes}<i class="nb" in:scale>{unreadNotes > 9 ? '9+' : unreadNotes}</i>{/if}
            </button>
            {#if voice.channel}
              <button class="ib" class:lit={voice.muted} use:tip={voice.muted ? 'Unmute' : 'Mute'} onclick={() => setMuted(!voice.muted)} in:scale>{#if voice.muted}<MicOff size={17} strokeWidth={1.7} />{:else}<Mic size={17} strokeWidth={1.7} />{/if}</button>
              <button class="ib bad" use:tip={'Leave voice'} onclick={() => leaveVoice()} in:scale><PhoneOff size={17} strokeWidth={1.7} /></button>
            {/if}
            {#if me}
              <button class="ib me" onclick={() => (you = true)} use:tip={me.display}>
                <Avatar user={{ ...me, status: st }} size={26} status ring="var(--chrome-solid)" />
              </button>
            {/if}
          </div>
        {/if}
      </div>
      </div>
      {/if}
    </div>
    </div>
  </EdgePanel>
{/if}

<style>
  .edge {
    position: fixed;
    left: 50%;
    bottom: 0;
    width: 320px;
    translate: -50% 0;
    height: 6px;
    /* Above the dots, which sit at the bottom too: their lower part is the hot edge. */
    z-index: 862;
  }
  /* Where the Shards menu lives: a dot for each Shard, the one you're on a little bigger. Click for the menu, scroll
     over them to switch. */
  .dots {
    position: fixed;
    left: 50%;
    bottom: 0;
    translate: -50% 0;
    z-index: 861;
    display: flex;
    align-items: center;
    gap: 7px;
    height: 18px;
    padding: 0 14px;
  }
  .dots i {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: color-mix(in srgb, var(--text) 30%, transparent);
    box-shadow: 0 0 0 1px color-mix(in srgb, var(--bg) 35%, transparent);
    transition:
      width 320ms var(--spring),
      height 320ms var(--spring),
      background 220ms;
  }
  .dots i.on {
    width: 7px;
    height: 7px;
    background: color-mix(in srgb, var(--text) 85%, transparent);
  }
  .dots:hover i {
    background: color-mix(in srgb, var(--text) 50%, transparent);
  }
  .dots:hover i.on {
    background: var(--text);
  }
  .scrim {
    position: fixed;
    inset: 0;
    z-index: 862;
    background: linear-gradient(to top, rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.12) 60%);
  }
  :global(.shards-panel) {
    left: 50%;
    translate: -50% 0;
    width: min(520px, calc(100vw - 80px));
    transition: width 360ms var(--ease);
  }
  :global(.shards-panel.asking) {
    width: min(600px, calc(100vw - 80px));
  }
  .sizer {
    overflow: hidden;
    transition: height 420ms var(--ease);
  }
  .inner {
    display: grid;
    padding: 14px 14px 12px;
  }
  .pane {
    grid-area: 1 / 1;
    min-width: 0;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 4px;
  }
  .tile {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 10px;
    height: 104px;
    border-radius: 18px;
    color: var(--muted);
    font-size: 13px;
    font-weight: 550;
    animation: up 460ms var(--spring) both;
    animation-delay: calc(60ms + var(--i) * 30ms);
    transition:
      background var(--t-fast),
      color var(--t-fast),
      transform 260ms var(--spring);
  }
  @keyframes up {
    from {
      opacity: 0;
      transform: translateY(14px);
    }
  }
  .tile:hover {
    background: var(--hover);
    color: var(--text);
  }
  .tile:active {
    transform: scale(0.95);
  }
  .tile.on {
    background: color-mix(in srgb, var(--text) 9%, transparent);
    color: var(--text);
  }
  .badge {
    position: absolute;
    top: 18px;
    left: calc(50% + 10px);
    min-width: 17px;
    height: 17px;
    padding: 0 5px;
    display: grid;
    place-items: center;
    border-radius: 99px;
    background: var(--text);
    color: var(--bg);
    font-style: normal;
    font-size: 10px;
    font-weight: 700;
  }
  .row-wrap {
    position: relative;
    height: 48px;
    margin-top: 8px;
    animation: up 460ms var(--spring) both;
    animation-delay: 240ms;
  }
  .row {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
  }
  .ib {
    display: grid;
    place-items: center;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    color: var(--muted);
    transition:
      background var(--t-fast),
      color var(--t-fast),
      transform 220ms var(--spring);
  }
  .ib:hover {
    background: var(--hover);
    color: var(--text);
  }
  .ib:active {
    transform: scale(0.9);
  }
  .ib.lit {
    background: var(--text);
    color: var(--bg);
  }
  .ib.bad:hover {
    color: #ff8f8f;
  }
  .ib.me {
    margin-left: 8px;
  }
  .bell {
    position: relative;
  }
  .np {
    position: relative;
    display: flex;
    align-items: center;
    gap: 2px;
    margin-top: 8px;
    padding: 6px 6px 8px;
    border-radius: 16px;
    background: color-mix(in srgb, var(--text) 5%, transparent);
    overflow: hidden;
  }
  .npi {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    gap: 10px;
    text-align: left;
  }
  .npi img {
    flex: none;
    width: 38px;
    height: 38px;
    border-radius: 8px;
    object-fit: cover;
  }
  .npi span {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }
  .npi b,
  .npi em {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .npi b {
    font-size: 13px;
    font-weight: 600;
  }
  .npi em {
    font-style: normal;
    font-size: 12px;
    color: var(--muted);
  }
  .ib.sm {
    width: 34px;
    height: 34px;
  }
  .ib.pp {
    background: var(--text);
    color: var(--bg);
  }
  .npbar {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 2px;
    background: color-mix(in srgb, var(--text) 8%, transparent);
  }
  .npbar i {
    display: block;
    height: 100%;
    background: var(--text);
    transition: width 300ms linear;
  }
  .nb {
    position: absolute;
    top: 2px;
    right: 1px;
    min-width: 16px;
    height: 16px;
    padding: 0 4px;
    border-radius: 99px;
    background: var(--text);
    color: var(--bg);
    font: 700 10px/16px inherit;
    font-style: normal;
    text-align: center;
  }
</style>
