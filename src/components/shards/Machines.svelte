<script>
  // The Virtual Machines Shard: VeilOS, a whole Linux computer with its desktop, and VeilOS Terminal, the
  // same system with only a terminal, each running right here in a frame (vm/, from an unkernel build;
  // scripts/vendor.mjs) and kept running while another Shard shows. Each has its own saved disk, and both mount one
  // shared folder (~/Shared). The frames are cross-origin isolated by Veil's service worker, for several CPUs; they
  // sign in as you and go online through Veil's relay. A card shows its machine's real screen: live while it runs,
  // the last one it showed after, else a picture of a new one.
  import { fade, fly, scale } from 'svelte/transition';
  import { cubicOut } from 'svelte/easing';
  import { account } from '../../lib/account.svelte.js';
  import { settings, toast, ui } from '../../lib/state.svelte.js';
  import { asset, relayKey, wispUrl } from '../../lib/engines.js';
  import { ASSETS } from '../../lib/assets.gen.js';
  import { tip } from '../../lib/tooltip.js';
  import Modal from '../ui/Modal.svelte';
  import desktopShot from '../../assets/vm/desktop.webp';
  import terminalShot from '../../assets/vm/terminal.webp';
  import { Play, Power, RotateCw, Monitor, MonitorCog, SquareTerminal, Maximize, Minimize, LayoutGrid, ChevronLeft, Cpu, MemoryStick, HardDrive, Trash2, FolderOpen } from '@lucide/svelte';

  // Document-Isolation-Policy (what isolates the frames) is Chrome's, from version 137.
  const isolatable = Number(/Chrom(?:e|ium)\/(\d+)/.exec(navigator.userAgent)?.[1] ?? 0) >= 137;
  const cores = navigator.hardwareConcurrency || 2;
  // Half the host's threads, as unkernel's page: a guest CPU the host deschedules stalls the others.
  const cpus = isolatable ? Math.min(4, Math.max(1, cores >> 1)) : 1;
  const dm = navigator.deviceMemory;
  const memGB = !dm || dm >= 8 ? 4 : dm >= 4 ? 3 : 1.5;

  const MACHINES = [
    { id: 'desktop', name: 'VeilOS', mode: '', disk: 'veil-v1', mem: memGB, shot: desktopShot, desc: 'A whole computer: a desktop with Chromium, files, a terminal and thousands of apps to install.' },
    { id: 'cli', name: 'VeilOS Terminal', mode: 'cli', disk: 'veil-cli-v1', mem: Math.min(2, memGB), shot: terminalShot, desc: 'Just the command line: fish, git, Python, compilers and anything apt installs. Lighter and quicker to start.' },
  ];
  const SHOT_KEY = (id) => `veil:vm-shot:${id}`;

  // Per machine: state 'off' | 'starting' | 'on', and its frame's address while it runs.
  let vms = $state(Object.fromEntries(MACHINES.map((m) => [m.id, { state: 'off', src: '' }])));
  let shots = $state(Object.fromEntries(MACHINES.map((m) => [m.id, localStorage.getItem(SHOT_KEY(m.id)) || ''])));
  let showing = $state(null);
  let frames = $state({});
  let stages = $state({});
  let used = $state({});
  let quota = $state(0);
  let confirmReset = $state(null);
  let bar = $state(false);
  let barTimer;

  const running = $derived(MACHINES.filter((m) => vms[m.id].state !== 'off').length);

  function vmUrl(m) {
    const me = account.user;
    const images = new URL(wispUrl('').replace(/^ws/, 'http'));
    images.pathname = images.pathname.replace(/\/?$/, '/') + 'vm/';
    const transport = settings.transport === 'auto' ? 'auto' : settings.transport === 'https' ? 'https' : 'ws';
    const h = new URLSearchParams({ relay: wispUrl(), key: relayKey() || '', carrier: asset(ASSETS.httpTransport), transport, image: images.href });
    if (m.mode) h.set('mode', m.mode);
    if (me?.username) h.set('user', me.username);
    if (me?.display) h.set('name', me.display);
    return `${asset('vm/desktop.html')}#${h}`;
  }

  async function start(m) {
    if (vms[m.id].state !== 'off') return open(m);
    await navigator.serviceWorker?.ready;
    vms[m.id] = { state: 'starting', src: vmUrl(m) };
    open(m);
  }
  function open(m) {
    showing = m.id;
    if (m.mode) peek(2600);
    requestAnimationFrame(() => frames[m.id]?.focus());
  }
  function back() {
    snap();
    showing = null;
    measure();
  }
  function stop(m) {
    vms[m.id] = { state: 'off', src: '' };
    if (showing === m.id) showing = null;
    measure();
  }
  function restart(m) {
    stop(m);
    requestAnimationFrame(() => start(m));
  }
  // Full screen, with the keyboard locked to it as an app's would be (Esc, Ctrl+W and the like go to Linux; holding
  // Esc leaves).
  let full = $state(null);
  function fullscreen(m) {
    if (document.fullscreenElement) return void document.exitFullscreen?.();
    stages[m.id]
      ?.requestFullscreen?.()
      .then(() => (navigator.keyboard?.lock?.().catch(() => {}), frames[m.id]?.focus()))
      .catch(() => {});
  }
  function onFull() {
    full = MACHINES.find((m) => stages[m.id] && document.fullscreenElement === stages[m.id])?.id ?? null;
    if (!full) navigator.keyboard?.unlock?.();
    for (const m of MACHINES) frames[m.id]?.contentWindow?.postMessage({ veilVmFull: full === m.id }, location.origin);
    if (full) frames[full]?.focus();
  }
  // Coming back to this Shard, the machine showing has the keyboard again.
  $effect(() => {
    if (ui.space === 'vms' && showing) requestAnimationFrame(() => frames[showing]?.focus());
  });
  // Which machine shows, for the Shards menu (a desktop's taskbar is where its edge is).
  $effect(() => {
    ui.vm = showing && ui.space === 'vms' ? MACHINES.find((m) => m.id === showing)?.mode || 'desktop' : null;
  });
  // The terminal's bar (it has no taskbar to hold Veil's button) shows for a moment when it opens, and when the
  // pointer comes to the top edge.
  function peek(ms = 0) {
    clearTimeout(barTimer);
    bar = true;
    if (ms) barTimer = setTimeout(() => (bar = false), ms);
  }
  function hide() {
    clearTimeout(barTimer);
    barTimer = setTimeout(() => (bar = false), 500);
  }

  // Pictures of the running machines' screens, while the list shows.
  function snap() {
    for (const m of MACHINES) if (vms[m.id].state === 'on') frames[m.id]?.contentWindow?.postMessage({ veilVmShot: true }, location.origin);
  }
  $effect(() => {
    if (showing || !running) return;
    snap();
    const t = setInterval(snap, 4000);
    return () => clearInterval(t);
  });
  function keep(m, blob) {
    const r = new FileReader();
    r.onload = () => {
      shots[m.id] = r.result;
      try {
        localStorage.setItem(SHOT_KEY(m.id), r.result);
      } catch {}
    };
    r.readAsDataURL(blob);
  }

  function onMessage(e) {
    const m = MACHINES.find((x) => frames[x.id] && e.source === frames[x.id].contentWindow);
    if (!m || !e.data?.veilVm) return;
    const { veilVm: s, detail, image } = e.data;
    if (s === 'cmd') {
      if (detail === 'shards') ui.shardsAsk++;
      else if (detail === 'machines') (document.fullscreenElement && document.exitFullscreen?.(), back());
      else if (detail === 'fullscreen') fullscreen(m);
      else if (detail === 'restart') restart(m);
      else if (detail === 'off') stop(m);
    } else if (s === 'ready') vms[m.id].state = 'on';
    else if (s === 'shot' && image) keep(m, image);
    else if (s === 'off') stop(m);
    else if (s === 'error') toast(`${m.name} stopped: ${detail || 'something went wrong'}`, { icon: 'alert', duration: 6000 });
  }

  // What each saved disk (OPFS kwdisk/<name>) and the shared folder (OPFS veil-shared) take.
  async function sizeOf(path) {
    try {
      let d = await navigator.storage.getDirectory();
      for (const p of path) d = await d.getDirectoryHandle(p);
      let n = 0;
      const walk = async (dir) => {
        for await (const h of dir.values()) {
          if (h.kind === 'file') n += (await h.getFile().catch(() => ({ size: 0 }))).size;
          else await walk(h);
        }
      };
      await walk(d);
      return n;
    } catch {
      return 0;
    }
  }
  async function measure() {
    const out = { shared: await sizeOf(['veil-shared']) };
    for (const m of MACHINES) out[m.id] = await sizeOf(['kwdisk', m.disk]);
    used = out;
    quota = (await navigator.storage.estimate?.().catch(() => null))?.quota ?? 0;
  }
  measure();

  async function reset(m) {
    confirmReset = null;
    if (vms[m.id].state !== 'off') stop(m);
    await new Promise((r) => setTimeout(r, 600));
    try {
      const kw = await (await navigator.storage.getDirectory()).getDirectoryHandle('kwdisk');
      await kw.removeEntry(m.disk, { recursive: true });
      toast(`${m.name} is back to new`, { icon: 'trash' });
    } catch (e) {
      if (e?.name !== 'NotFoundError') toast(`Couldn’t erase it: ${e?.message || e}`, { icon: 'alert' });
    }
    shots[m.id] = '';
    localStorage.removeItem(SHOT_KEY(m.id));
    measure();
  }

  const size = (b) => (b >= 1073741824 ? `${(b / 1073741824).toFixed(1)} GB` : b >= 1048576 ? `${Math.round(b / 1048576)} MB` : b ? `${Math.max(1, Math.round(b / 1024))} KB` : 'Empty');
  const total = $derived((used.shared ?? 0) + MACHINES.reduce((n, m) => n + (used[m.id] ?? 0), 0));
  const STORE = $derived([...MACHINES.map((m) => ({ id: m.id, label: m.name, icon: HardDrive, bytes: used[m.id] ?? 0 })), { id: 'shared', label: 'Shared folder', icon: FolderOpen, bytes: used.shared ?? 0, path: '~/Shared' }]);
</script>

<svelte:window onmessage={onMessage} />
<svelte:document onfullscreenchange={onFull} />

<div class="vms">
  {#if !showing}
    <div class="list" in:fade={{ duration: 220 }}>
      <header class="hello" in:fly={{ x: -12, duration: 500, easing: cubicOut }}>
        <span class="mark"><MonitorCog size={20} strokeWidth={1.7} /></span>
        <h1>Virtual Machines</h1>
      </header>

      <div class="grid">
        {#each MACHINES as m, i (m.id)}
          {@const st = vms[m.id].state}
          {@const Kind = m.mode ? SquareTerminal : Monitor}
          <article class="cell" class:live={st !== 'off'} in:fly={{ y: 14, duration: 420, delay: 60 + i * 80, easing: cubicOut }}>
            <div class="glass"></div>
            <div class="wg">
              <div class="hd">
                <span class="ttl"><Kind size="1.05em" strokeWidth={1.9} />{m.mode ? 'Terminal' : 'Desktop'}</span>
                <span class="state" class:on={st !== 'off'}>
                  {#if st !== 'off'}<i class="dot" class:pulse={st === 'starting'}></i>{/if}{st === 'on' ? 'Running' : st === 'starting' ? 'Starting' : 'Off'}
                </span>
              </div>
              <button class="shot" onclick={() => start(m)} aria-label={st === 'off' ? `Start ${m.name}` : `Open ${m.name}`}>
                <img src={shots[m.id] || m.shot} alt="" draggable="false" class:dim={st === 'off'} />
                <span class="play"><Play size={20} fill="currentColor" strokeWidth={0} /></span>
              </button>
              <h2>{m.name}</h2>
              <p>{m.desc}</p>
              <div class="foot">
                <button class="go" onclick={() => start(m)}>{#if st === 'off'}<Play size={14} fill="currentColor" strokeWidth={0} /> Start{:else}Open{/if}</button>
                {#if st !== 'off'}
                  <button class="ib" use:tip={'Restart'} onclick={() => restart(m)} in:scale={{ duration: 180, start: 0.8 }}><RotateCw size={16} strokeWidth={1.8} /></button>
                  <button class="ib bad" use:tip={'Turn off'} onclick={() => stop(m)} in:scale={{ duration: 180, start: 0.8 }}><Power size={16} strokeWidth={1.8} /></button>
                {/if}
                <span class="specs">{cpus} {cpus === 1 ? 'CPU' : 'CPUs'} · {m.mem} GB · {used[m.id] === undefined ? '…' : size(used[m.id])}</span>
                <button class="ib bad" use:tip={'Erase and start over'} onclick={() => (confirmReset = m)}><Trash2 size={15} strokeWidth={1.8} /></button>
              </div>
            </div>
          </article>
        {/each}

        <section class="cell wide" in:fly={{ y: 14, duration: 420, delay: 220, easing: cubicOut }}>
          <div class="glass"></div>
          <div class="wg">
            <div class="hd">
              <span class="ttl"><HardDrive size="1.05em" strokeWidth={1.9} />Storage</span>
              <span class="sub">{size(total)}{quota ? ` of ${size(quota)}` : ''}</span>
            </div>
            <div class="meter" aria-hidden="true">
              {#each STORE as s, i (s.id)}<i style:width="{quota ? Math.max(s.bytes ? 0.6 : 0, (s.bytes / quota) * 100) : 0}%" style:--o={1 - i * 0.28}></i>{/each}
            </div>
            <ul>
              {#each STORE as s, i (s.id)}
                {@const Icon = s.icon}
                <li>
                  <span class="sw" style:--o={1 - i * 0.28}></span>
                  <Icon size={15} strokeWidth={1.8} />
                  <span class="lbl">{s.label}{#if s.path}<code>{s.path}</code>{/if}</span>
                  <span class="num">{size(s.bytes)}</span>
                </li>
              {/each}
            </ul>
            <p class="note">Each machine keeps its own system and files. The shared folder is the same in both, even while both run.</p>
          </div>
        </section>
      </div>

      {#if running || !isolatable}
        <span class="badge" transition:fade={{ duration: 200 }} use:tip={!isolatable ? 'Chrome runs them on several CPUs, several times faster' : ''}>
          {#if running}<i class="dot"></i>{running} running{:else}One CPU in this browser{/if}
        </span>
      {/if}
    </div>
  {/if}

  {#each MACHINES as m (m.id)}
    {#if vms[m.id].src}
      <div class="stage" class:shown={showing === m.id} bind:this={stages[m.id]}>
        <iframe bind:this={frames[m.id]} src={vms[m.id].src} title={m.name} allow="cross-origin-isolated; fullscreen; clipboard-read; clipboard-write; autoplay; microphone; camera; gamepad" onload={() => showing === m.id && frames[m.id]?.focus()}></iframe>
        {#if m.mode}
          <div class="hot" onpointerenter={() => peek()} role="presentation"><i></i></div>
        {/if}
        {#if m.mode && bar && showing === m.id}
          <div class="pill" transition:fly={{ y: -14, duration: 240, easing: cubicOut }} onpointerenter={() => peek()} onpointerleave={hide} role="toolbar" tabindex="-1">
            <button class="pb" onclick={back}><ChevronLeft size={16} strokeWidth={2} /> Machines</button>
            <span class="sep"></span>
            <span class="nm"><i class="dot" class:pulse={vms[m.id].state === 'starting'}></i>{m.name}</span>
            <span class="sep"></span>
            <button class="ib sm" use:tip={'Veil menu (Alt+`)'} onclick={() => ui.shardsAsk++}><LayoutGrid size={15} strokeWidth={1.8} /></button>
            <button class="ib sm" use:tip={full === m.id ? 'Leave full screen' : 'Full screen'} onclick={() => fullscreen(m)}>{#if full === m.id}<Minimize size={15} strokeWidth={1.8} />{:else}<Maximize size={15} strokeWidth={1.8} />{/if}</button>
            <button class="ib sm" use:tip={'Restart'} onclick={() => restart(m)}><RotateCw size={15} strokeWidth={1.8} /></button>
            <button class="ib sm bad" use:tip={'Turn off'} onclick={() => stop(m)}><Power size={15} strokeWidth={1.8} /></button>
          </div>
        {/if}
      </div>
    {/if}
  {/each}
</div>

{#if confirmReset}
  {@const m = confirmReset}
  <Modal onclose={() => (confirmReset = null)} label="Erase {m.name}">
    <div class="dlg">
      <h3>Erase {m.name}?</h3>
      <p>Everything installed and saved in it ({size(used[m.id] ?? 0)}) is deleted, and it starts over as new. The shared folder stays as it is.</p>
      <div class="row">
        <button class="plain" onclick={() => (confirmReset = null)}>Cancel</button>
        <button class="danger" onclick={() => reset(m)}>Erase</button>
      </div>
    </div>
  </Modal>
{/if}

<style>
  .vms {
    position: absolute;
    inset: 0;
  }
  .list {
    position: absolute;
    inset: 0;
    overflow-y: auto;
    padding: 72px 24px 90px;
  }
  /* As Home: the Shard's name at the top left, beside a glass tile. */
  .hello {
    position: absolute;
    top: 18px;
    left: 22px;
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .mark {
    display: grid;
    place-items: center;
    width: 38px;
    height: 38px;
    border-radius: 12px;
    background: color-mix(in srgb, var(--surface) 62%, transparent);
    backdrop-filter: blur(16px);
    box-shadow:
      inset 0 1px 0 color-mix(in srgb, var(--text) 10%, transparent),
      0 0 0 1px color-mix(in srgb, var(--text) 5%, transparent);
  }
  h1 {
    margin: 0;
    font-size: 20px;
    font-weight: 650;
    letter-spacing: -0.015em;
    text-shadow: 0 1px 12px rgba(0, 0, 0, 0.5);
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 400px), 1fr));
    gap: 22px;
    max-width: 870px;
    margin: 0 auto;
  }
  /* Home's widgets: frosted glass over the waves, lifting a little under the pointer. */
  .cell {
    position: relative;
    border-radius: 30px;
    transition: transform 300ms var(--spring);
  }
  .cell:not(.wide):hover {
    transform: translateY(-3px);
  }
  .wide {
    grid-column: 1 / -1;
  }
  .glass {
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: color-mix(in srgb, var(--surface) 62%, transparent);
    backdrop-filter: blur(26px) saturate(1.5);
    box-shadow:
      inset 0 1px 0 color-mix(in srgb, var(--text) 10%, transparent),
      inset 0 0 0 1px color-mix(in srgb, var(--text) 4%, transparent),
      0 24px 50px -28px rgba(0, 0, 0, 0.85);
    transition: box-shadow 300ms;
  }
  .cell.live .glass {
    box-shadow:
      inset 0 1px 0 color-mix(in srgb, var(--text) 14%, transparent),
      inset 0 0 0 1px color-mix(in srgb, var(--text) 12%, transparent),
      0 24px 50px -28px rgba(0, 0, 0, 0.85);
  }
  .wg {
    position: relative;
    display: flex;
    flex-direction: column;
    padding: 18px;
  }
  .hd {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 12px;
    padding: 0 2px;
  }
  .ttl {
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--muted);
  }
  .state,
  .sub {
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 12.5px;
    font-weight: 600;
    color: var(--faint);
  }
  .state.on {
    color: var(--text);
  }
  .dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: currentColor;
  }
  .dot.pulse {
    animation: pulse 1.2s ease-in-out infinite;
  }
  @keyframes pulse {
    50% {
      opacity: 0.25;
    }
  }
  .shot {
    position: relative;
    display: block;
    aspect-ratio: 16 / 10;
    border-radius: 18px;
    overflow: hidden;
    background: #0c0d12;
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--text) 6%, transparent);
    cursor: pointer;
  }
  .shot img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
    transition:
      transform 500ms var(--spring),
      filter 300ms;
  }
  .shot img.dim {
    filter: saturate(0.6) brightness(0.7);
  }
  .shot:hover img {
    transform: scale(1.03);
  }
  .play {
    position: absolute;
    left: 50%;
    top: 50%;
    display: grid;
    place-items: center;
    width: 54px;
    height: 54px;
    padding-left: 3px;
    border-radius: 50%;
    color: #0c0d12;
    background: rgba(255, 255, 255, 0.94);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.45);
    transform: translate(-50%, -50%) scale(0.85);
    opacity: 0;
    transition:
      opacity 200ms,
      transform 300ms var(--spring);
  }
  .shot:hover .play,
  .shot:focus-visible .play {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1);
  }
  h2 {
    margin: 16px 2px 4px;
    font-size: 18px;
    font-weight: 650;
    letter-spacing: -0.01em;
  }
  .wg > p {
    margin: 0 2px;
    color: var(--muted);
    line-height: 1.45;
    font-size: 13.5px;
  }
  .foot {
    display: flex;
    align-items: center;
    gap: 4px;
    margin-top: 16px;
  }
  /* Home's Play: a white pill. */
  .go {
    display: flex;
    align-items: center;
    gap: 7px;
    height: 38px;
    padding: 0 18px;
    margin-right: 4px;
    border-radius: 99px;
    background: #fff;
    color: #0c0d12;
    font-weight: 650;
    font-size: 14px;
    box-shadow: 0 6px 20px -8px rgba(0, 0, 0, 0.6);
    transition: transform 260ms var(--spring);
  }
  .go:hover {
    transform: scale(1.04);
  }
  .go:active {
    transform: scale(0.96);
  }
  .ib {
    display: grid;
    place-items: center;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    color: var(--muted);
    transition:
      background 160ms,
      color 160ms;
  }
  .ib:hover {
    background: color-mix(in srgb, var(--text) 9%, transparent);
    color: var(--text);
  }
  .ib.bad:hover {
    color: #e5484d;
  }
  .specs {
    flex: 1;
    text-align: right;
    font-size: 12.5px;
    color: var(--faint);
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .meter {
    display: flex;
    gap: 2px;
    height: 8px;
    margin: 2px 2px 8px;
    border-radius: 99px;
    overflow: hidden;
    background: color-mix(in srgb, var(--text) 7%, transparent);
  }
  .meter i {
    background: color-mix(in srgb, var(--text) calc(var(--o) * 85%), transparent);
    transition: width 500ms var(--spring);
  }
  ul {
    margin: 0;
    padding: 0;
    list-style: none;
  }
  li {
    display: flex;
    align-items: center;
    gap: 10px;
    height: 40px;
    padding: 0 2px;
    font-size: 13.5px;
    color: var(--muted);
  }
  li + li {
    border-top: 1px solid color-mix(in srgb, var(--text) 6%, transparent);
  }
  .sw {
    width: 8px;
    height: 8px;
    border-radius: 3px;
    background: color-mix(in srgb, var(--text) calc(var(--o) * 85%), transparent);
  }
  .lbl {
    flex: 1;
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text);
  }
  .lbl code {
    padding: 2px 8px;
    border-radius: 7px;
    font-size: 12px;
    color: var(--muted);
    background: color-mix(in srgb, var(--text) 7%, transparent);
  }
  .num {
    font-variant-numeric: tabular-nums;
  }
  .note {
    margin: 8px 2px 0;
    font-size: 12.5px;
    color: var(--faint);
  }
  /* As Home's Edit: a quiet pill at the bottom right. */
  .badge {
    position: absolute;
    right: 22px;
    bottom: 24px;
    display: flex;
    align-items: center;
    gap: 8px;
    height: 34px;
    padding: 0 16px;
    border-radius: 99px;
    background: color-mix(in srgb, var(--surface) 60%, transparent);
    backdrop-filter: blur(14px);
    box-shadow: 0 0 0 1px var(--line);
    color: var(--muted);
    font-size: 13px;
    font-weight: 600;
  }
  .stage {
    position: absolute;
    inset: 0;
    background: #0c0d12;
    visibility: hidden;
  }
  .stage.shown {
    visibility: visible;
  }
  iframe {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    border: 0;
    display: block;
  }
  /* The terminal's bar lives at the top edge: a faint handle marks it, and the pointer anywhere along the top
     brings it. */
  .hot {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 10px;
    z-index: 2;
    display: flex;
    justify-content: center;
  }
  .hot i {
    width: 44px;
    height: 4px;
    margin-top: 3px;
    border-radius: 99px;
    background: rgba(233, 233, 241, 0.22);
  }
  .pill {
    position: absolute;
    top: 10px;
    left: 50%;
    z-index: 3;
    display: flex;
    align-items: center;
    gap: 2px;
    height: 44px;
    padding: 0 6px;
    border-radius: 15px;
    transform: translateX(-50%);
    color: #e9e9f1;
    background: rgba(21, 22, 30, 0.86);
    border: 1px solid rgba(225, 228, 255, 0.1);
    box-shadow: 0 12px 36px rgba(0, 0, 0, 0.45);
    backdrop-filter: blur(18px) saturate(1.2);
  }
  .pb {
    display: flex;
    align-items: center;
    gap: 4px;
    height: 32px;
    padding: 0 10px 0 6px;
    border-radius: 10px;
    font-size: 13px;
    font-weight: 600;
    color: #e9e9f1;
  }
  .pb:hover {
    background: rgba(233, 233, 241, 0.08);
  }
  .nm {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 0 10px;
    font-size: 13px;
    font-weight: 600;
  }
  .sep {
    width: 1px;
    height: 18px;
    background: rgba(225, 228, 255, 0.12);
  }
  .pill .ib.sm {
    width: 32px;
    height: 32px;
    border-radius: 10px;
    color: #9c9eb0;
  }
  .pill .ib.sm:hover {
    color: #e9e9f1;
    background: rgba(233, 233, 241, 0.08);
  }
  .pill .ib.sm.bad:hover {
    color: #e5484d;
  }
  .dlg {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 22px;
  }
  .dlg h3 {
    margin: 0;
    font-size: 16px;
  }
  .dlg p {
    margin: 0;
    color: var(--muted);
    line-height: 1.5;
  }
  .row {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 6px;
  }
  .row button {
    height: 36px;
    padding: 0 16px;
    border-radius: 10px;
    font-weight: 600;
  }
  .plain:hover {
    background: var(--hover);
  }
  .danger {
    background: #e5484d;
    color: white;
  }
</style>
