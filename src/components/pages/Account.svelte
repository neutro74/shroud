<script>
  // shroud://account: profile (with a live preview), account details, linked accounts, devices and sync.
  import { fly, fade, slide } from 'svelte/transition';
  import { cubicOut } from 'svelte/easing';
  import { toast } from '../../lib/state.svelte.js';
  import { account, api, updateMe, uploadImage, logout, syncPrefs, syncNow, linkPopup, refreshMe, isAdmin } from '../../lib/account.svelte.js';
  import { LINK_NAMES } from '../../lib/brands.js';
  import { newTab } from '../../lib/tabs.svelte.js';
  import SideNav from './SideNav.svelte';
  import ProfileCard from '../profile/ProfileCard.svelte';
  import Avatar from '../profile/Avatar.svelte';
  import Brand from '../profile/Brand.svelte';
  import Switch from '../ui/Switch.svelte';
  import Modal from '../ui/Modal.svelte';
  import { UserRound, Palette, Link2, MonitorSmartphone, RefreshCw, LogOut, Upload, Trash2, BadgeCheck, Plus, Eye, EyeOff, X, ShieldCheck, Check, Gamepad2 } from '@lucide/svelte';

  let { rest = '' } = $props();
  let section = $state(['profile', 'account', 'links', 'devices', 'sync'].includes(rest) ? rest : 'profile');
  const NAV = [
    { id: 'profile', label: 'Profile', icon: Palette },
    { id: 'account', label: 'My account', icon: UserRound },
    { id: 'links', label: 'Connections', icon: Link2 },
    { id: 'devices', label: 'Devices', icon: MonitorSmartphone },
    { id: 'sync', label: 'Sync', icon: RefreshCw },
  ];

  const me = $derived(account.user);

  /* ----- profile draft ----- */
  const snapshot = () => ({ display: me?.display ?? '', profile: structuredClone($state.snapshot(me?.profile ?? {})) });
  let draft = $state(snapshot());
  let saving = $state(false);
  const dirty = $derived(JSON.stringify(draft) !== JSON.stringify(snapshot()));
  const preview = $derived({ ...me, display: draft.display, profile: draft.profile, status: draft.profile.status === 'invisible' ? 'offline' : draft.profile.status || 'online' });

  async function saveProfile() {
    saving = true;
    try {
      await updateMe({ display: draft.display, profile: draft.profile });
      draft = snapshot();
      toast('Profile saved');
    } catch (e) {
      toast(e.message, { icon: 'alert' });
    } finally {
      saving = false;
    }
  }

  let uploading = $state('');
  async function pick(kind) {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/png,image/jpeg,image/gif,image/webp';
    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) return;
      uploading = kind;
      try {
        const id = await uploadImage(file, kind === 'avatar' ? { width: 256, height: 256 } : { width: 960, height: 384 });
        draft.profile[kind] = id;
      } catch (e) {
        toast(e.message, { icon: 'alert' });
      } finally {
        uploading = '';
      }
    };
    input.click();
  }

  const EFFECTS = [
    ['none', 'None'], ['sparkles', 'Sparkles'], ['snow', 'Snow'], ['aurora', 'Aurora'], ['embers', 'Embers'],
    ['stars', 'Stars'], ['rain', 'Rain'], ['hearts', 'Hearts'], ['waves', 'Waves'], ['glitch', 'Glitch'],
  ];
  const DECOS = [['none', 'None'], ['ring', 'Ring'], ['glow', 'Glow'], ['orbit', 'Orbit'], ['halo', 'Halo'], ['flame', 'Flame'], ['pulse', 'Pulse']];
  const STYLES = [['plain', 'Plain'], ['gradient', 'Gradient'], ['glow', 'Glow'], ['shimmer', 'Shimmer'], ['rainbow', 'Rainbow']];
  const STATUSES = [['online', 'Online', '#3ecf7a'], ['idle', 'Idle', '#f0b232'], ['dnd', 'Do not disturb', '#f0475a'], ['invisible', 'Invisible', '#6b6d80']];
  const THEMES = [
    ['#3b2a6b', '#7b3fa0'], ['#14324a', '#1f6f8b'], ['#3d1f2b', '#a33b55'], ['#1d3b2a', '#3f8f5f'],
    ['#4a3510', '#b0742a'], ['#1b1b22', '#3a3a4a'], ['#2a1a4a', '#d06a9a'], ['#0f2b3a', '#6bc5ff'],
  ];

  /* ----- account ----- */
  let username = $state(me?.username ?? '');
  let pw = $state({ old: '', next: '', busy: false });
  async function saveUsername() {
    try {
      await updateMe({ username });
      toast('Username changed');
    } catch (e) {
      toast(e.message, { icon: 'alert' });
    }
  }
  async function changePassword() {
    pw.busy = true;
    try {
      await api('POST', '/auth/password', { old: pw.old, password: pw.next });
      pw = { old: '', next: '', busy: false };
      toast('Password changed; other devices were signed out');
    } catch (e) {
      toast(e.message, { icon: 'alert' });
      pw.busy = false;
    }
  }

  /* ----- devices ----- */
  let sessions = $state([]);
  async function loadSessions() {
    try {
      sessions = (await api('GET', '/auth/sessions')).sessions;
    } catch {}
  }
  async function endSession(id, all = false) {
    await api('POST', '/auth/sessions/end', all ? { all: true } : { id });
    loadSessions();
  }
  $effect(() => {
    if (section === 'devices') loadSessions();
  });

  /* ----- links ----- */
  let providers = $state([]);
  let manual = $state(null);
  async function loadProviders() {
    try {
      providers = (await api('GET', '/links/providers')).providers;
    } catch {}
  }
  $effect(() => {
    if (section === 'links' && !providers.length) loadProviders();
  });
  const linked = $derived(Object.fromEntries((me?.links ?? []).map((l) => [l.kind, l])));
  async function connect(p) {
    if (!p.verify) return (manual = { kind: p.kind, name: linked[p.kind]?.name ?? '' });
    try {
      const { url } = await api('POST', '/links/start', { kind: p.kind });
      const ok = await linkPopup(url);
      await refreshMe();
      if (ok) toast(`${p.name} linked`);
    } catch (e) {
      toast(e.message, { icon: 'alert' });
    }
  }
  async function saveManual() {
    try {
      await api('POST', '/links/manual', { kind: manual.kind, name: manual.name });
      manual = null;
      await refreshMe();
    } catch (e) {
      toast(e.message, { icon: 'alert' });
    }
  }
  async function unlink(kind) {
    await api('POST', '/links/remove', { kind });
    await refreshMe();
  }
  async function toggleShown(l) {
    await api('POST', '/links/update', { kind: l.kind, shown: !l.shown });
    await refreshMe();
  }

  const ago = (t) => {
    const s = (Date.now() - t) / 1000;
    if (s < 90) return 'just now';
    if (s < 3600) return `${Math.round(s / 60)} min ago`;
    if (s < 86400) return `${Math.round(s / 3600)} h ago`;
    return new Date(t).toLocaleDateString();
  };
</script>

<div class="page">
  <SideNav items={NAV} bind:value={section} title="Account">
    <button class="out" onclick={logout}><LogOut size={15} /> Sign out</button>
    {#if isAdmin()}
      <button class="out" onclick={() => newTab('shroud://admin')}><ShieldCheck size={15} /> Admin</button>
    {/if}
  </SideNav>

  <div class="main">
    {#key section}
      <div class="sec" in:fly={{ y: 10, duration: 320, easing: cubicOut }}>
        {#if section === 'profile'}
          <div class="split">
            <div class="form">
              <h3>Profile</h3>
              <p class="lead">How you look to everyone on Shroud.</p>

              <div class="grp">
                <label class="lbl">Picture</label>
                <div class="row">
                  <Avatar user={preview} size={56} />
                  <button class="btn" onclick={() => pick('avatar')} disabled={uploading === 'avatar'}><Upload size={14} /> {uploading === 'avatar' ? 'Uploading…' : 'Upload'}</button>
                  {#if draft.profile.avatar}<button class="btn ghost" onclick={() => (draft.profile.avatar = null)}><Trash2 size={14} /> Remove</button>{/if}
                </div>
                <p class="hint">PNG, JPEG, WebP or an animated GIF.</p>
              </div>

              <div class="grp">
                <label class="lbl">Banner</label>
                <div class="row">
                  <button class="btn" onclick={() => pick('banner')} disabled={uploading === 'banner'}><Upload size={14} /> {uploading === 'banner' ? 'Uploading…' : 'Upload image'}</button>
                  {#if draft.profile.banner}<button class="btn ghost" onclick={() => (draft.profile.banner = null)}><Trash2 size={14} /> Remove</button>{/if}
                  <label class="swatch" style:background={draft.profile.bannerColor || '#2a2a33'}>
                    <input type="color" bind:value={draft.profile.bannerColor} />
                  </label>
                  <span class="hint inline">Colour, when there's no image</span>
                </div>
              </div>

              <div class="two">
                <div class="grp">
                  <label class="lbl" for="dn">Display name</label>
                  <input id="dn" class="field" maxlength="32" bind:value={draft.display} />
                </div>
                <div class="grp">
                  <label class="lbl" for="pn">Pronouns</label>
                  <input id="pn" class="field" maxlength="40" bind:value={draft.profile.pronouns} placeholder="Add your pronouns" />
                </div>
              </div>

              <div class="grp">
                <label class="lbl" for="bio">About me <span class="count">{(draft.profile.bio ?? '').length}/300</span></label>
                <textarea id="bio" class="field area" maxlength="300" rows="4" bind:value={draft.profile.bio} placeholder="Say something about yourself"></textarea>
              </div>

              <div class="grp">
                <label class="lbl">Status</label>
                <div class="chips">
                  {#each STATUSES as [v, label, c] (v)}
                    <button class="chip" class:on={(draft.profile.status || 'online') === v} onclick={() => (draft.profile.status = v)}>
                      <i style:background={c}></i>{label}
                    </button>
                  {/each}
                </div>
                <div class="row" style="margin-top:8px">
                  <input class="field emoji" maxlength="4" bind:value={draft.profile.emoji} placeholder="🙂" />
                  <input class="field grow" maxlength="80" bind:value={draft.profile.customStatus} placeholder="Custom status" />
                </div>
              </div>

              <div class="grp">
                <div class="lbl between">
                  <span>Profile theme</span>
                  <Switch checked={!!draft.profile.theme?.length} onchange={(v) => (draft.profile.theme = v ? ['#3b2a6b', '#7b3fa0'] : null)} />
                </div>
                {#if draft.profile.theme?.length}
                  <div class="themes" transition:slide={{ duration: 240 }}>
                    {#each THEMES as t (t.join())}
                      <button class="th" class:on={draft.profile.theme.join() === t.join()} style:background="linear-gradient(160deg, {t[0]}, {t[1]})" onclick={() => (draft.profile.theme = [...t])} aria-label="Theme"></button>
                    {/each}
                    <label class="swatch" style:background={draft.profile.theme[0]}><input type="color" bind:value={draft.profile.theme[0]} /></label>
                    <label class="swatch" style:background={draft.profile.theme[1]}><input type="color" bind:value={draft.profile.theme[1]} /></label>
                  </div>
                {/if}
              </div>

              <div class="grp">
                <label class="lbl">Name style</label>
                <div class="chips">
                  {#each STYLES as [v, label] (v)}
                    <button
                      class="chip"
                      class:on={(draft.profile.nameStyle || 'plain') === v}
                      onclick={() => {
                        draft.profile.nameStyle = v;
                        if (v !== 'plain' && !draft.profile.nameColors?.some((c) => c !== '#e9e9f1')) draft.profile.nameColors = ['#a9b2ff', '#ff9ad5', '#ffd27a'];
                      }}>{label}</button
                    >
                  {/each}
                </div>
                {#if draft.profile.nameStyle && draft.profile.nameStyle !== 'rainbow'}
                  <div class="row" style="margin-top:8px" transition:slide={{ duration: 200 }}>
                    {#each [0, 1, 2].slice(0, draft.profile.nameStyle === 'plain' ? 1 : draft.profile.nameStyle === 'glow' ? 2 : 3) as i (i)}
                      <label class="swatch" style:background={draft.profile.nameColors?.[i] || '#e9e9f1'}>
                        <input
                          type="color"
                          value={draft.profile.nameColors?.[i] || '#e9e9f1'}
                          oninput={(e) => {
                            const c = [...(draft.profile.nameColors ?? [])];
                            while (c.length <= i) c.push('#e9e9f1');
                            c[i] = e.currentTarget.value;
                            draft.profile.nameColors = c;
                          }}
                        />
                      </label>
                    {/each}
                  </div>
                {/if}
              </div>

              <div class="grp">
                <label class="lbl">Picture decoration</label>
                <div class="tiles">
                  {#each DECOS as [v, label] (v)}
                    <button class="tile" class:on={(draft.profile.decoration || 'none') === v} onclick={() => (draft.profile.decoration = v)}>
                      <Avatar user={{ ...preview, profile: { ...draft.profile, decoration: v } }} size={34} />
                      <span>{label}</span>
                    </button>
                  {/each}
                </div>
              </div>

              <div class="grp">
                <label class="lbl">Profile effect</label>
                <div class="chips">
                  {#each EFFECTS as [v, label] (v)}
                    <button class="chip" class:on={(draft.profile.effect || 'none') === v} onclick={() => (draft.profile.effect = v)}>{label}</button>
                  {/each}
                </div>
              </div>
            </div>

            <div class="preview">
              <span class="plabel">Preview</span>
              <ProfileCard user={preview} width={320} />
            </div>
          </div>
        {:else if section === 'account'}
          <h3>My account</h3>
          <p class="lead">Your sign-in details.</p>
          <div class="panel">
            <div class="me">
              <Avatar user={me} size={60} status />
              <div>
                <strong>{me.display}</strong>
                <span>@{me.username}{me.role === 'admin' ? ' · Admin' : ''}</span>
              </div>
            </div>
            <div class="grp">
              <label class="lbl" for="un">Username</label>
              <div class="row">
                <input id="un" class="field grow" bind:value={username} spellcheck="false" />
                <button class="btn" disabled={username === me.username} onclick={saveUsername}>Change</button>
              </div>
              <p class="hint">Letters, numbers, _ and . — people use this to find you.</p>
            </div>
          </div>
          <div class="panel">
            <h4>Password</h4>
            <div class="two">
              <input class="field" type="password" autocomplete="current-password" placeholder="Current password" bind:value={pw.old} />
              <input class="field" type="password" autocomplete="new-password" placeholder="New password (6+ characters)" bind:value={pw.next} />
            </div>
            <div class="row end"><button class="btn" disabled={!pw.old || pw.next.length < 6 || pw.busy} onclick={changePassword}>Change password</button></div>
          </div>
          <div class="panel">
            <h4>Sign out</h4>
            <div class="row">
              <button class="btn" onclick={logout}><LogOut size={14} /> Sign out here</button>
              <button class="btn danger" onclick={() => endSession(null, true).then(() => toast('Signed out everywhere else'))}>Sign out other devices</button>
            </div>
          </div>
        {:else if section === 'links'}
          <h3>Connections</h3>
          <p class="lead">Show your other accounts on your profile. Verified accounts get a check, and some unlock perks.</p>

          {#if me.links?.length}
            <div class="linked">
              {#each me.links as l (l.kind)}
                <div class="lk" transition:slide={{ duration: 220 }}>
                  <Brand kind={l.kind} size={22} />
                  <div class="lt">
                    <strong>{l.name}{#if l.verified}<span class="ver"><BadgeCheck size={14} /></span>{/if}</strong>
                    <span>{LINK_NAMES[l.kind]} · {l.verified ? 'Verified' : 'Not verified'}</span>
                  </div>
                  <button class="icon-btn" title={l.shown ? 'Shown on profile' : 'Hidden from profile'} onclick={() => toggleShown(l)}>
                    {#if l.shown}<Eye size={16} />{:else}<EyeOff size={16} />{/if}
                  </button>
                  <button class="icon-btn" title="Remove" onclick={() => unlink(l.kind)}><X size={16} /></button>
                </div>
              {/each}
            </div>
          {/if}

          <h4 class="sub">Add an account</h4>
          <div class="provs">
            {#each providers as p (p.kind)}
              <button class="prov" class:done={linked[p.kind]?.verified} onclick={() => connect(p)}>
                <Brand kind={p.kind} size={22} />
                <span>{p.name}</span>
                {#if p.verify}<em>Verify</em>{/if}
              </button>
            {/each}
          </div>

          <div class="perk">
            <span class="pi"><Gamepad2 size={18} /></span>
            <div>
              <strong>Steam perks {#if me.perks?.includes('steam')}<span class="on-badge"><Check size={12} /> Active</span>{/if}</strong>
              <p>A verified Steam account gets the Steam badge on your profile and full online multiplayer in Shroud's games.</p>
            </div>
          </div>
        {:else if section === 'devices'}
          <h3>Devices</h3>
          <p class="lead">Where you're signed in.</p>
          <div class="list">
            {#each sessions as s (s.id)}
              <div class="dev" transition:slide={{ duration: 200 }}>
                <MonitorSmartphone size={20} />
                <div class="lt">
                  <strong>{s.agent || 'Unknown device'}{#if s.current}<span class="cur">This device</span>{/if}</strong>
                  <span>Active {ago(s.seen)} · signed in {new Date(s.created).toLocaleDateString()}</span>
                </div>
                {#if !s.current}<button class="btn" onclick={() => endSession(s.id)}>Sign out</button>{/if}
              </div>
            {/each}
          </div>
        {:else if section === 'sync'}
          <h3>Sync</h3>
          <p class="lead">Keep Shroud the same on every device you sign in on.</p>
          <div class="panel">
            {#each [['settings', 'Settings', 'Theme, background, layout and the rest of Settings.'], ['library', 'Pins and bookmarks', 'Combined from every device.'], ['history', 'History', 'Your browsing history, on all devices.']] as [k, label, desc] (k)}
              <div class="srow">
                <div><strong>{label}</strong><span>{desc}</span></div>
                <Switch bind:checked={syncPrefs[k]} />
              </div>
            {/each}
          </div>
          <div class="row">
            <button class="btn" onclick={syncNow} disabled={account.sync.busy}><RefreshCw size={14} class={account.sync.busy ? 'spinning' : ''} /> Sync now</button>
            <span class="hint inline">{account.sync.error ? account.sync.error : account.sync.at ? `Last synced ${ago(account.sync.at)}` : ''}</span>
          </div>
        {/if}
      </div>
    {/key}
  </div>
</div>

{#if dirty && section === 'profile'}
  <div class="savebar" transition:fly={{ y: 30, duration: 320, easing: cubicOut }}>
    <span>You have unsaved changes</span>
    <button class="btn ghost" onclick={() => (draft = snapshot())}>Reset</button>
    <button class="btn primary" onclick={saveProfile} disabled={saving}>{saving ? 'Saving…' : 'Save changes'}</button>
  </div>
{/if}

{#if manual}
  <Modal onclose={() => (manual = null)} width={380} label="Add account">
    <div class="mm">
      <div class="mh"><Brand kind={manual.kind} size={24} /><strong>{LINK_NAMES[manual.kind]}</strong></div>
      <p class="hint">Shown on your profile without a check, since it can't be verified here.</p>
      <input class="field" bind:value={manual.name} placeholder={manual.kind === 'website' ? 'example.com' : 'Your username there'} />
      <div class="row end">
        <button class="btn ghost" onclick={() => (manual = null)}>Cancel</button>
        <button class="btn primary" disabled={!manual.name.trim()} onclick={saveManual}><Plus size={14} /> Add</button>
      </div>
    </div>
  </Modal>
{/if}

<style>
  .page {
    position: absolute;
    inset: 0;
    overflow: auto;
    display: flex;
    gap: 34px;
    padding: 34px 40px 100px;
    background: var(--bg);
  }
  .main {
    flex: 1;
    min-width: 0;
    max-width: 900px;
  }
  .out {
    display: flex;
    align-items: center;
    gap: 9px;
    width: 100%;
    height: 34px;
    padding: 0 10px;
    border-radius: 10px;
    color: var(--muted);
  }
  .out:hover {
    background: var(--hover);
    color: var(--text);
  }
  h3 {
    margin: 0;
    font-size: 22px;
    font-weight: 700;
    letter-spacing: -0.015em;
  }
  h4 {
    margin: 0 0 10px;
    font-size: 13px;
    font-weight: 650;
  }
  h4.sub {
    margin-top: 22px;
  }
  .lead {
    margin: 4px 0 22px;
    color: var(--muted);
  }
  .split {
    display: flex;
    gap: 34px;
    align-items: flex-start;
  }
  .form {
    flex: 1;
    min-width: 0;
  }
  .preview {
    position: sticky;
    top: 0;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .plabel {
    font-size: 11px;
    font-weight: 650;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: var(--faint);
  }
  .grp {
    margin-bottom: 20px;
  }
  .lbl {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 7px;
    font-size: 12px;
    font-weight: 600;
    color: var(--muted);
  }
  .lbl.between {
    justify-content: space-between;
  }
  .count {
    margin-left: auto;
    font-weight: 450;
    color: var(--faint);
  }
  .row {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }
  .row.end {
    justify-content: flex-end;
    margin-top: 10px;
  }
  .two {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }
  .field {
    width: 100%;
    height: 38px;
    border-radius: 10px;
  }
  .field:focus {
    border-color: color-mix(in srgb, var(--text) 28%, transparent);
  }
  .field.area {
    height: auto;
    padding: 9px 11px;
    resize: vertical;
    line-height: 1.45;
  }
  .grow {
    flex: 1;
    width: auto;
  }
  .emoji {
    width: 52px;
    text-align: center;
    font-size: 16px;
  }
  .hint {
    margin: 6px 0 0;
    font-size: 12px;
    color: var(--faint);
  }
  .hint.inline {
    margin: 0;
  }
  .btn.ghost {
    background: none;
    border-color: transparent;
    color: var(--muted);
  }
  .btn.ghost:hover {
    background: var(--hover);
    color: var(--text);
  }
  .btn:disabled {
    opacity: 0.45;
    pointer-events: none;
  }
  .swatch {
    position: relative;
    width: 32px;
    height: 32px;
    border-radius: 9px;
    border: 1px solid var(--line);
    cursor: pointer;
    box-shadow: inset 0 0 0 2px rgba(0, 0, 0, 0.15);
    transition: transform var(--t) var(--spring);
  }
  .swatch:hover {
    transform: scale(1.08);
  }
  .swatch input {
    position: absolute;
    inset: 0;
    opacity: 0;
    cursor: pointer;
  }
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .chip {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    height: 32px;
    padding: 0 12px;
    border-radius: 99px;
    background: var(--surface2);
    border: 1px solid var(--line);
    color: var(--muted);
    font-weight: 500;
    transition:
      background var(--t-fast),
      color var(--t-fast),
      border-color var(--t-fast),
      transform var(--t) var(--spring);
  }
  .chip:hover {
    color: var(--text);
  }
  .chip:active {
    transform: scale(0.95);
  }
  .chip.on {
    background: var(--text);
    color: var(--bg);
    border-color: transparent;
  }
  .chip i {
    width: 8px;
    height: 8px;
    border-radius: 50%;
  }
  .themes {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .th {
    width: 32px;
    height: 32px;
    border-radius: 9px;
    border: 2px solid transparent;
    transition:
      transform var(--t) var(--spring),
      border-color var(--t-fast);
  }
  .th:hover {
    transform: scale(1.08);
  }
  .th.on {
    border-color: var(--text);
  }
  .tiles {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(76px, 1fr));
    gap: 8px;
  }
  .tile {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    padding: 14px 6px 9px;
    border-radius: 12px;
    background: var(--surface2);
    border: 1px solid var(--line);
    color: var(--muted);
    font-size: 12px;
    transition:
      border-color var(--t-fast),
      transform var(--t) var(--spring),
      color var(--t-fast);
  }
  .tile:hover {
    transform: translateY(-2px);
    color: var(--text);
  }
  .tile.on {
    border-color: color-mix(in srgb, var(--text) 55%, transparent);
    color: var(--text);
  }
  .panel {
    padding: 16px;
    margin-bottom: 14px;
    border-radius: 14px;
    background: var(--surface);
    border: 1px solid var(--line);
  }
  .panel .grp:last-child {
    margin-bottom: 0;
  }
  .me {
    display: flex;
    align-items: center;
    gap: 14px;
    margin-bottom: 18px;
  }
  .me strong {
    display: block;
    font-size: 16px;
  }
  .me span {
    color: var(--muted);
  }
  .linked,
  .list {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .lk,
  .dev {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 14px;
    border-radius: 12px;
    background: var(--surface);
    border: 1px solid var(--line);
  }
  .lt {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
  }
  .lt strong {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .lt span {
    color: var(--muted);
    font-size: 12.5px;
  }
  .ver {
    display: inline-grid;
    color: #6bc5ff;
  }
  .cur {
    font-size: 11px;
    font-weight: 600;
    padding: 1px 7px;
    border-radius: 99px;
    background: color-mix(in srgb, #3ecf7a 18%, transparent);
    color: #6ee7a8;
  }
  .provs {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    gap: 8px;
  }
  .prov {
    display: flex;
    align-items: center;
    gap: 10px;
    height: 46px;
    padding: 0 12px;
    border-radius: 12px;
    background: var(--surface);
    border: 1px solid var(--line);
    font-weight: 550;
    text-align: left;
    transition:
      transform var(--t) var(--spring),
      background var(--t-fast);
  }
  .prov:hover {
    transform: translateY(-2px);
    background: var(--surface2);
  }
  .prov span {
    flex: 1;
  }
  .prov em {
    font-style: normal;
    font-size: 10.5px;
    font-weight: 600;
    padding: 2px 7px;
    border-radius: 99px;
    background: color-mix(in srgb, #6bc5ff 16%, transparent);
    color: #8fd3ff;
  }
  .prov.done {
    opacity: 0.5;
  }
  .perk {
    display: flex;
    gap: 14px;
    margin-top: 22px;
    padding: 16px;
    border-radius: 14px;
    background: linear-gradient(135deg, color-mix(in srgb, #1b2838 80%, transparent), color-mix(in srgb, #2a475e 60%, transparent));
    border: 1px solid color-mix(in srgb, #66c0f4 25%, transparent);
  }
  .pi {
    display: grid;
    place-items: center;
    width: 36px;
    height: 36px;
    flex: none;
    border-radius: 10px;
    background: rgba(102, 192, 244, 0.15);
    color: #66c0f4;
  }
  .perk p {
    margin: 3px 0 0;
    color: var(--muted);
  }
  .on-badge {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    margin-left: 6px;
    font-size: 11px;
    padding: 1px 7px;
    border-radius: 99px;
    background: rgba(102, 192, 244, 0.18);
    color: #8fd3ff;
  }
  .srow {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 10px 0;
  }
  .srow + .srow {
    border-top: 1px solid var(--line);
  }
  .srow > div {
    flex: 1;
    display: flex;
    flex-direction: column;
  }
  .srow span {
    color: var(--muted);
    font-size: 12.5px;
  }
  .savebar {
    position: absolute;
    left: 50%;
    bottom: 22px;
    translate: -50% 0;
    z-index: 30;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 9px 10px 9px 18px;
    border-radius: 14px;
    background: color-mix(in srgb, var(--raised) 92%, transparent);
    border: 1px solid var(--line);
    box-shadow: 0 18px 40px -12px rgba(0, 0, 0, 0.6);
    backdrop-filter: blur(14px);
  }
  .savebar span {
    margin-right: 14px;
    font-weight: 550;
  }
  .mm {
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .mh {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 16px;
  }
  .mm .hint {
    margin: 0;
  }
  :global(.spinning) {
    animation: spin 900ms linear infinite;
  }
  @keyframes spin {
    to {
      transform: rotate(1turn);
    }
  }
  @media (max-width: 1000px) {
    .split {
      flex-direction: column-reverse;
    }
    .preview {
      position: static;
    }
  }
</style>
