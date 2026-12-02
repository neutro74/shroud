<script>
  import { settings, toast } from '../../lib/state.svelte.js';
  import { themeById, accentHex } from '../../lib/themes.js';
  import { putFile, deleteFile, forgetUrl, fileUrl } from '../../lib/db.js';
  import { api, mediaUrl } from '../../lib/account.svelte.js';
  import { SCENES, SCENE_NAMES, scenePalette } from '../../lib/backgrounds/index.js';
  import Row from '../ui/Row.svelte';
  import Group from '../ui/Group.svelte';
  import Slider from '../ui/Slider.svelte';
  import Segmented from '../ui/Segmented.svelte';
  import { Upload, Check } from '@lucide/svelte';

  const bg = settings.background;
  const theme = $derived(themeById(settings.theme));

  function mini(canvas, kind) {
    const s = new SCENES[kind](canvas, scenePalette(kind, theme, accentHex(settings.accent)), { fps: 30 });
    s.start();
    const stop = $effect.root(() => {
      $effect(() => s.setPalette(scenePalette(kind, theme, accentHex(settings.accent))));
    });
    return { destroy: () => (s.destroy(), stop()) };
  }

  let customPreview = $state(null);
  $effect(() => {
    if (bg.customId) fileUrl(bg.customId).then((u) => (customPreview = u ?? (bg.customMedia ? mediaUrl(bg.customMedia) : null)));
    else customPreview = bg.customMedia ? mediaUrl(bg.customMedia) : null;
  });

  async function upload(e) {
    const file = e.currentTarget.files?.[0];
    if (!file) return;
    if (file.size > 200 * 1024 * 1024) return toast('That file is over 200 MB', { icon: 'alert' });
    if (bg.customId) {
      forgetUrl(bg.customId);
      await deleteFile(bg.customId).catch(() => {});
    }
    const id = 'bg-' + Date.now();
    await putFile(id, file);
    bg.customId = id;
    bg.customType = file.type;
    bg.customMedia = null;
    bg.kind = 'custom';
    toast('Background set', { icon: 'check' });
    // Up to 10 MB it also goes to the account, so other devices show it too.
    if (file.size <= 10 * 1024 * 1024) {
      try {
        bg.customMedia = (await api('POST', '/media', file, { type: file.type })).id;
      } catch {}
    }
  }
</script>

<Group>
<Row label="Style" stack>
<div class="kinds">
  {#each Object.entries(SCENE_NAMES).map(([v, label]) => ({ v, label })) as k (k.v)}
    <button class="kind" class:on={bg.kind === k.v} onclick={() => (bg.kind = k.v)}>
      <canvas use:mini={k.v}></canvas>
      <span>{k.label}{#if bg.kind === k.v}<Check size={13} strokeWidth={2.4} />{/if}</span>
    </button>
  {/each}
  <button class="kind" class:on={bg.kind === 'solid'} onclick={() => (bg.kind = 'solid')}>
    <span class="solid"></span>
    <span>Gradient{#if bg.kind === 'solid'}<Check size={13} strokeWidth={2.4} />{/if}</span>
  </button>
  <label class="kind" class:on={bg.kind === 'custom'}>
    {#if customPreview}
      {#if bg.customType?.startsWith('video/')}
        <video src={customPreview} muted autoplay loop playsinline></video>
      {:else}
        <img src={customPreview} alt="" />
      {/if}
    {:else}
      <span class="upload"><Upload size={18} strokeWidth={1.8} /><small>Image, GIF or video</small></span>
    {/if}
    <span>Your own{#if bg.kind === 'custom'}<Check size={13} strokeWidth={2.4} />{/if}</span>
    <input type="file" accept="image/*,video/*" onchange={upload} onclick={(e) => customPreview && bg.kind !== 'custom' && (e.preventDefault(), (bg.kind = 'custom'))} />
  </label>
</div>
</Row>

{#if SCENES[bg.kind]}
  <Row label="Intensity" desc={bg.kind === 'waves' ? 'How tall the waves roll.' : 'How many points drift across.'}>
    <Slider bind:value={bg.intensity} min={0.4} max={1.6} step={0.05} format={(v) => Math.round(v * 100) + '%'} />
  </Row>
{/if}
{#if bg.kind === 'custom'}
  <Row label="Change file" desc="Stored in this browser only.">
    <label class="btn"><Upload size={14} /> Choose<input class="hidden" type="file" accept="image/*,video/*" onchange={upload} /></label>
  </Row>
  <Row label="Fit">
    <Segmented bind:value={bg.fit} options={[{ value: 'cover', label: 'Fill' }, { value: 'contain', label: 'Fit' }]} />
  </Row>
  <Row label="Dim">
    <Slider bind:value={bg.dim} min={0} max={0.85} step={0.01} format={(v) => Math.round(v * 100) + '%'} />
  </Row>
  <Row label="Blur">
    <Slider bind:value={bg.blur} min={0} max={40} step={1} format={(v) => v + 'px'} />
  </Row>
{/if}
</Group>

<style>
  .kinds {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
  }
  .kind {
    position: relative;
    display: grid;
    gap: 8px;
    padding: 6px;
    border-radius: var(--r-md);
    font-size: 12.5px;
    font-weight: 500;
    cursor: pointer;
    transition: background var(--t-fast), transform var(--t) var(--spring);
  }
  .kind:hover {
    background: var(--hover);
  }
  .kind:active {
    transform: scale(0.97);
  }
  .kind > span:last-of-type {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 0 2px;
  }
  .kind :global(svg) {
    color: var(--accent);
  }
  canvas,
  .solid,
  .upload,
  img,
  video {
    width: 100%;
    height: 78px;
    display: block;
    border-radius: 10px;
    box-shadow: 0 0 0 1px var(--line);
    object-fit: cover;
    transition: box-shadow var(--t);
  }
  .on canvas,
  .on .solid,
  .on .upload,
  .on img,
  .on video {
    box-shadow: 0 0 0 2px var(--accent);
  }
  .solid {
    background:
      radial-gradient(120px 80px at 85% 0%, var(--accent-soft), transparent 70%),
      linear-gradient(180deg, var(--bg), var(--bg2));
  }
  .upload {
    display: grid;
    place-content: center;
    justify-items: center;
    gap: 6px;
    color: var(--muted);
    background: var(--hover);
    border: 1px dashed var(--line);
    box-shadow: none;
  }
  .upload small {
    font-size: 11px;
    color: var(--faint);
  }
  .kind input,
  .hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    opacity: 0;
  }
  label.btn {
    position: relative;
    cursor: pointer;
  }
</style>
