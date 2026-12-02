<script>
  import { tip } from '../../lib/tooltip.js';
  import { settings, toast } from '../../lib/state.svelte.js';
  import { PRESETS, presetIcon, currentPreset, launchBlank, comboOf, isEmbedded, coverShot } from '../../lib/cloak.svelte.js';
  import { coverPage } from '../../lib/covers.js';
  import { putFile, fileUrl } from '../../lib/db.js';
  import Row from '../ui/Row.svelte';
  import Group from '../ui/Group.svelte';
  import Switch from '../ui/Switch.svelte';
  import Segmented from '../ui/Segmented.svelte';
  import { SquareDashed, Upload, Keyboard, X, ScreenShare, RotateCcw } from '@lucide/svelte';

  const c = settings.cloak;
  let recording = $state(false);
  let overlayPreview = $state(null);

  $effect(() => {
    const v = c.overlayImage;
    if (v?.startsWith('file:')) fileUrl(v.slice(5)).then((u) => (overlayPreview = u));
    else overlayPreview = v || null;
  });

  function pick(p) {
    c.preset = p.id;
    c.title = '';
    c.icon = '';
    c.panicUrl = p.url;
    if (!c.overlayImage?.startsWith('file:')) c.overlayImage = null;
    c.enabled = true;
  }

  function record(e) {
    if (!recording) return;
    e.preventDefault();
    e.stopPropagation();
    if (e.key === 'Escape') {
      recording = false;
      return;
    }
    const combo = comboOf(e);
    if (!combo) return;
    c.panicKey = combo;
    recording = false;
    toast(`Panic key set to ${combo}`, { icon: 'check' });
  }

  async function uploadIcon(e) {
    const file = e.currentTarget.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => (c.icon = reader.result);
    reader.readAsDataURL(file);
  }

  async function uploadOverlay(e) {
    const file = e.currentTarget.files?.[0];
    if (!file) return;
    const id = 'overlay-' + Date.now();
    await putFile(id, file);
    c.overlayImage = 'file:' + id;
    toast('Overlay picture set', { icon: 'check' });
  }

  // A picture of one of your real tabs (your own Classroom, say) matches best: the browser asks which tab to share,
  // one frame is kept, and sharing stops straight away.
  async function captureTab() {
    let stream;
    try {
      stream = await navigator.mediaDevices.getDisplayMedia({ video: { displaySurface: 'browser' }, audio: false, selfBrowserSurface: 'exclude', preferCurrentTab: false });
      const v = document.createElement('video');
      v.srcObject = stream;
      v.muted = true;
      await v.play();
      await new Promise((r) => setTimeout(r, 350));
      const cv = document.createElement('canvas');
      cv.width = v.videoWidth;
      cv.height = v.videoHeight;
      cv.getContext('2d').drawImage(v, 0, 0);
      const blob = await new Promise((r) => cv.toBlob(r, 'image/webp', 0.85));
      const id = 'overlay-' + Date.now();
      await putFile(id, new File([blob], 'cover.webp', { type: 'image/webp' }));
      c.overlayImage = 'file:' + id;
      toast('Cover picture set', { icon: 'check' });
    } catch (e) {
      if (e?.name !== 'NotAllowedError') toast('Couldn’t capture that tab', { icon: 'alert' });
    } finally {
      stream?.getTracks().forEach((t) => t.stop());
    }
  }

  const preset = $derived(currentPreset());
  const coverHtml = $derived(!overlayPreview && c.preset ? coverPage(c.preset) : null);
</script>

<svelte:window onkeydowncapture={record} />

<Group title="Tab">
  <Row label="Cloak this tab" desc="Shows another site's name and icon in the browser tab. Alt+C toggles it.">
    <Switch bind:checked={c.enabled} />
  </Row>
  <Row label="Disguise as" stack>
    <div class="presets">
      {#each PRESETS as p (p.id)}
        <button class="preset" class:on={c.preset === p.id && !c.title} onclick={() => pick(p)} use:tip={p.title}>
          <img src={presetIcon(p.id)} alt="" width="18" height="18" />
          <span>{p.name}</span>
        </button>
      {/each}
    </div>
    <div class="tabpreview">
      <div class="chrome-tab">
        <img src={c.icon || (preset ? presetIcon(preset.id) : 'favicon.svg')} alt="" width="16" height="16" />
        <span>{c.title || preset?.title || 'Veil'}</span>
        <X size={12} />
      </div>
    </div>
  </Row>
  <Row label="Custom title" stack>
    <input class="field wide" placeholder={preset?.title ?? 'Title'} bind:value={c.title} />
  </Row>
  <Row label="Custom icon" desc="A picture used as the tab icon.">
    {#if c.icon}<button class="btn" onclick={() => (c.icon = '')}>Reset</button>{/if}
    <label class="btn"><Upload size={14} /> Upload<input class="hidden" type="file" accept="image/*" onchange={uploadIcon} /></label>
  </Row>
</Group>

<Group title="Cover picture">
  <Row label="Cover when you look away" desc="A picture of the disguise covers Veil when the pointer leaves or another tab opens, so the tab preview shows it too.">
    <Switch bind:checked={c.overlay} />
  </Row>
  {#if c.overlay}
    <Row label="Cover when" stack>
      <Segmented bind:value={c.overlayTrigger} options={[{ value: 'leave', label: 'Pointer leaves' }, { value: 'blur', label: 'Tab changes' }]} />
    </Row>
    <Row label="Picture" desc={c.overlayImage ? 'Your own picture.' : `${preset?.name ?? 'The disguise'}'s page. A picture of your real tab matches best.`}>
      <div class="shot">
        {#if overlayPreview}<img src={overlayPreview} alt="" />{:else if c.preset && coverShot(c.preset)}<img src={coverShot(c.preset)} alt="" onerror={(e) => (e.currentTarget.style.display = 'none')} />{:else if coverHtml}<iframe srcdoc={coverHtml} sandbox="" tabindex="-1" title=""></iframe>{/if}
      </div>
      <button class="btn" onclick={captureTab} use:tip={'Capture one of your tabs'}><ScreenShare size={14} /></button>
      <label class="btn" use:tip={'Upload a picture'}><Upload size={14} /><input class="hidden" type="file" accept="image/*" onchange={uploadOverlay} /></label>
      {#if c.overlayImage}<button class="btn" onclick={() => (c.overlayImage = null)} use:tip={'Back to the preset’s page'}><RotateCcw size={14} /></button>{/if}
    </Row>
  {/if}
</Group>

<Group title="Hide Veil">
  <Row label="Open in about:blank" desc={isEmbedded() ? 'Already running inside about:blank.' : 'Moves Veil into an about:blank tab; this tab goes to the panic page.'}>
    <button class="btn" onclick={launchBlank} disabled={isEmbedded()}><SquareDashed size={14} /> Open</button>
  </Row>
  <Row label="Panic key" desc="Leaves for the panic page instantly, even from inside a site.">
    <button class="btn rec" class:recording onclick={() => (recording = !recording)}><Keyboard size={14} />{recording ? 'Press a key' : c.panicKey || 'Set'}</button>
    {#if c.panicKey}<button class="icon-btn" use:tip={'Remove'} onclick={() => (c.panicKey = '')}><X size={14} /></button>{/if}
  </Row>
  <Row label="Panic page" stack>
    <input class="field wide" bind:value={c.panicUrl} spellcheck="false" />
  </Row>
  <Row label="Ask before leaving" desc="The browser confirms before the tab can close.">
    <Switch bind:checked={c.confirmLeave} />
  </Row>
</Group>

<style>
  .presets {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 6px;
  }
  .preset {
    display: flex;
    align-items: center;
    gap: 9px;
    height: 36px;
    padding: 0 10px;
    border-radius: 9px;
    font-size: 12.3px;
    text-align: left;
    box-shadow: 0 0 0 1px var(--line) inset;
    transition:
      background var(--t-fast),
      box-shadow var(--t),
      transform var(--t) var(--spring);
  }
  .preset span {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
  .preset img {
    flex: none;
    border-radius: 4px;
  }
  .preset:hover {
    background: var(--hover);
  }
  .preset:active {
    transform: scale(0.97);
  }
  .preset.on {
    background: var(--hover);
    box-shadow: 0 0 0 1.5px color-mix(in srgb, var(--accent) 70%, transparent) inset;
  }
  .tabpreview {
    margin-top: 10px;
    padding: 10px 12px 0;
    border-radius: 10px;
    background: var(--bg);
  }
  .chrome-tab {
    display: flex;
    align-items: center;
    gap: 9px;
    width: 220px;
    height: 32px;
    padding: 0 12px;
    border-radius: 9px 9px 0 0;
    background: #fff;
    color: #1f1f1f;
    font-family: system-ui, sans-serif;
    font-size: 12px;
  }
  .chrome-tab span {
    flex: 1;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
  .shot {
    width: 96px;
    height: 54px;
    border-radius: 7px;
    overflow: hidden;
    background: var(--hover);
    box-shadow: 0 0 0 1px var(--line);
  }
  .shot {
    position: relative;
  }
  /* The cover page drawn at a desktop size and scaled down to the thumbnail. */
  .shot iframe {
    position: absolute;
    left: 0;
    top: 0;
    width: 1440px;
    height: 810px;
    border: 0;
    transform: scale(0.0667);
    transform-origin: 0 0;
    pointer-events: none;
  }
  .shot img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top left;
    display: block;
  }
  label.btn {
    position: relative;
    cursor: pointer;
  }
  .hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    opacity: 0;
  }
  .rec.recording {
    color: var(--accent);
    animation: pulse 1s ease-in-out infinite;
  }
  @keyframes pulse {
    50% {
      box-shadow: 0 0 0 4px var(--accent-soft);
    }
  }
  .wide {
    width: 100%;
  }
</style>
