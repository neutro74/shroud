<script>
  // shroud://admin: access tokens, people, the server's health, the audit log and site-wide settings.
  import { fly, fade, slide, scale } from 'svelte/transition';
  import { flip } from 'svelte/animate';
  import { cubicOut } from 'svelte/easing';
  import { toast } from '../../lib/state.svelte.js';
  import { account, api, isAdmin } from '../../lib/account.svelte.js';
  import SideNav from './SideNav.svelte';
  import Avatar from '../profile/Avatar.svelte';
  import Name from '../profile/Name.svelte';
  import ProfileCard from '../profile/ProfileCard.svelte';
  import Switch from '../ui/Switch.svelte';
  import Modal from '../ui/Modal.svelte';
  import { tip } from '../../lib/tooltip.js';
  import { Gauge, KeyRound, Users, ScrollText, SlidersHorizontal, Copy, Plus, Ban, Trash2, Search, ShieldCheck, ShieldOff, LogOut, KeyRound as Key, X, RefreshCw, Megaphone, Check } from '@lucide/svelte';

  let { rest = '', embedded = false } = $props();
  let section = $state(['overview', 'tokens', 'users', 'audit', 'settings'].includes(rest) ? rest : 'overview');
  $effect(() => {
    if (embedded && ['overview', 'tokens', 'users', 'audit', 'settings'].includes(rest)) section = rest;
  });

  let overview = $state(null);
  let invites = $state([]);
  let users = $state([]);
  let auditItems = $state([]);
  let config = $state({ announcement: null, features: {}, links: {}, network: { udp: true, blockedPorts: [] } });

  const NAV = $derived([
    { id: 'overview', label: 'Overview', icon: Gauge },
    { id: 'tokens', label: 'Access tokens', icon: KeyRound, badge: invites.filter(live).length || '' },
    { id: 'users', label: 'People', icon: Users, badge: users.length || '' },
    { id: 'audit', label: 'Audit log', icon: ScrollText },
    { id: 'settings', label: 'Site settings', icon: SlidersHorizontal },
  ]);

  function live(i) {
    return !i.revoked && (!i.max_uses || i.uses < i.max_uses) && (!i.expires || i.expires > Date.now());
  }

  async function load(what = section) {
    try {
      if (what === 'overview') overview = await api('GET', '/admin/overview');
      if (what === 'tokens') invites = (await api('GET', '/admin/invites')).invites;
      if (what === 'users') users = (await api('GET', '/admin/users')).users;
      if (what === 'audit') auditItems = (await api('GET', '/admin/audit')).items;
      if (what === 'settings') config = await api('GET', '/admin/config');
    } catch (e) {
      toast(e.message, { icon: 'alert' });
    }
  }
  $effect(() => {
    load(section);
  });
  $effect(() => {
    load('tokens');
    load('users');
    const t = setInterval(() => section === 'overview' && load('overview'), 5000);
    return () => clearInterval(t);
  });

  /* ----- tokens ----- */
  let form = $state({ note: '', role: 'member', maxUses: 1, expiresDays: 7 });
  let fresh = $state(null);
  async function createToken() {
    try {
      const r = await api('POST', '/admin/invites', form);
      fresh = r.invite;
      form.note = '';
      load('tokens');
    } catch (e) {
      toast(e.message, { icon: 'alert' });
    }
  }
  const copy = (text) => navigator.clipboard.writeText(text).then(() => toast('Copied', { icon: 'link' }));
  async function revoke(code) {
    await api('POST', '/admin/invites/revoke', { code });
    load('tokens');
  }
  async function delInvite(code) {
    await api('POST', '/admin/invites/delete', { code });
    load('tokens');
  }

  /* ----- people ----- */
  let query = $state('');
  let open = $state(null);
  let confirm = $state(null);
  let newPw = $state('');
  const shown = $derived(users.filter((u) => !query || (u.username + ' ' + u.display).toLowerCase().includes(query.toLowerCase())));
  async function update(patch, done) {
    try {
      await api('POST', '/admin/users/update', { id: open.id, ...patch });
      await load('users');
      open = users.find((u) => u.id === open.id) ?? null;
      if (done) toast(done);
    } catch (e) {
      toast(e.message, { icon: 'alert' });
    }
  }
  async function removeUser() {
    try {
      await api('POST', '/admin/users/delete', { id: open.id });
      toast(`Deleted ${open.username}`, { icon: 'trash' });
      open = null;
      confirm = null;
      load('users');
    } catch (e) {
      toast(e.message, { icon: 'alert' });
    }
  }

  /* ----- settings ----- */
  let annText = $state('');
  let annTone = $state('info');
  $effect(() => {
    annText = config.announcement?.text ?? '';
    annTone = config.announcement?.tone ?? 'info';
  });
  async function saveAnn(clear = false) {
    config = await api('POST', '/admin/config', { announcement: clear ? null : { text: annText, tone: annTone } });
    account.announcement = config.announcement;
    toast(clear ? 'Announcement removed' : 'Announcement posted', { icon: 'check' });
  }
  // Site settings › Network: UDP and blocked ports for both relays.
  const portsText = (p) => (p ?? []).map((x) => (Array.isArray(x) ? x.join('-') : x)).join(', ');
  let blockedPorts = $state('');
  $effect(() => {
    blockedPorts = portsText(config.network?.blockedPorts);
  });
  async function saveNetwork(change, done) {
    try {
      config = await api('POST', '/admin/config', { network: change });
      toast(done, { icon: 'check' });
    } catch (e) {
      toast(e.message, { icon: 'alert' });
    }
  }
  let discordLink = $state('');
  $effect(() => {
    discordLink = config.links?.discord ?? '';
  });
  async function saveLinks() {
    try {
      config = await api('POST', '/admin/config', { links: { discord: discordLink.trim() } });
      account.links = config.links ?? {};
      toast(discordLink.trim() ? 'Discord link saved' : 'Discord link removed', { icon: 'check' });
    } catch (e) {
      toast(e.message, { icon: 'alert' });
    }
  }
  const FEATURES = [
    ['assistant', 'Assistant', 'The AI assistant, in the rail and its own page.'],
    ['chat', 'Chat', 'Servers, channels, messages and voice.'],
    ['games', 'Games', 'The games page.'],
    ['youtube', 'YouTube', 'The YouTube app.'],
    ['signups', 'New accounts', 'Access tokens can create accounts. Turn off to pause sign-ups.'],
  ];
  async function setFeature(k, v) {
    config = await api('POST', '/admin/config', { features: { [k]: v } });
    account.features = config.features;
  }

  const bytes = (n) => (n > 1e9 ? `${(n / 1e9).toFixed(1)} GB` : n > 1e6 ? `${(n / 1e6).toFixed(1)} MB` : `${Math.round(n / 1e3)} KB`);
  const dur = (ms) => {
    const s = ms / 1000;
    const d = Math.floor(s / 86400);
    const h = Math.floor((s % 86400) / 3600);
    const m = Math.floor((s % 3600) / 60);
    return d ? `${d}d ${h}h` : h ? `${h}h ${m}m` : `${m}m`;
  };
  const ago = (t) => {
    if (!t) return 'never';
    const s = (Date.now() - t) / 1000;
    if (s < 60) return 'just now';
    if (s < 3600) return `${Math.round(s / 60)}m ago`;
    if (s < 86400) return `${Math.round(s / 3600)}h ago`;
    return `${Math.round(s / 86400)}d ago`;
  };
  const when = (t) => new Date(t).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
</script>

{#if !isAdmin()}
  <div class="denied" in:fade>
    <ShieldOff size={30} strokeWidth={1.5} />
    <h3>Admins only</h3>
    <p>This page is for Veil's admins.</p>
  </div>
{:else}
  <div class="page" class:embedded>
    {#if !embedded}<SideNav items={NAV} bind:value={section} title="Admin" />{/if}
    <div class="main">
      {#key section}
        <div in:fly={{ y: 10, duration: 320, easing: cubicOut }}>
          {#if section === 'overview'}
            <h3>Overview</h3>
            <p class="lead">Live from the Pi, every few seconds.</p>
            {#if overview}
              <div class="stats">
                {#each [['People', overview.users, `${overview.signupsWeek} new this week`], ['Online now', overview.online, `${overview.activeToday} today`], ['Sessions', overview.sessions, 'signed-in devices'], ['Open tokens', overview.invites, 'can still be used']] as [label, n, sub] (label)}
                  <div class="stat">
                    <span class="sl">{label}</span>
                    <span class="sn">{n}</span>
                    <span class="ss">{sub}</span>
                  </div>
                {/each}
              </div>
              <div class="panels">
                <div class="panel">
                  <h4>Server</h4>
                  <dl>
                    <dt>Veil up</dt><dd>{dur(overview.server.uptime)}</dd>
                    <dt>Pi up</dt><dd>{dur(overview.server.hostUptime)}</dd>
                    <dt>Load</dt><dd>{overview.server.load.map((l) => l.toFixed(2)).join(' · ')} <span class="dim">({overview.server.cpus} cores)</span></dd>
                    <dt>Memory</dt><dd>{bytes(overview.server.memory.rss)} used by Veil · {bytes(overview.server.memory.free)} free of {bytes(overview.server.memory.total)}</dd>
                    <dt>Data</dt><dd>{bytes(overview.server.disk)} · {overview.media} images</dd>
                    <dt>Runtime</dt><dd>Node {overview.server.node} · {overview.server.platform}</dd>
                  </dl>
                  <div class="meter"><i style:width="{(1 - overview.server.memory.free / overview.server.memory.total) * 100}%"></i></div>
                </div>
                <div class="panel">
                  <h4>Traffic since start</h4>
                  <dl>
                    <dt>Page requests</dt><dd>{overview.stats.pages?.toLocaleString() ?? 0} <span class="dim">over HTTPS</span></dd>
                    <dt>Relay sockets</dt><dd>{overview.stats.sockets?.toLocaleString() ?? 0} <span class="dim">WebSocket</span></dd>
                    <dt>API calls</dt><dd>{overview.stats.api?.toLocaleString() ?? 0}</dd>
                    <dt>Assistant</dt><dd>{overview.stats.ai?.toLocaleString() ?? 0} <span class="dim">requests</span></dd>
                  </dl>
                </div>
              </div>
            {:else}
              <div class="skel"></div>
            {/if}
          {:else if section === 'tokens'}
            <h3>Access tokens</h3>
            <p class="lead">Give someone a token and they can make an account with it.</p>
            <div class="panel create">
              <input class="field grow" placeholder="Note (who it's for)" bind:value={form.note} maxlength="80" />
              <select class="field" bind:value={form.role}>
                <option value="member">Member</option>
                <option value="admin">Admin</option>
              </select>
              <select class="field" bind:value={form.maxUses}>
                <option value={1}>1 use</option>
                <option value={5}>5 uses</option>
                <option value={25}>25 uses</option>
                <option value={0}>Unlimited</option>
              </select>
              <select class="field" bind:value={form.expiresDays}>
                <option value={1}>1 day</option>
                <option value={7}>7 days</option>
                <option value={30}>30 days</option>
                <option value={0}>Never expires</option>
              </select>
              <button class="btn primary" onclick={createToken}><Plus size={14} /> Create</button>
            </div>

            {#if fresh}
              <div class="fresh" transition:scale={{ start: 0.96, duration: 260 }}>
                <span>New token{fresh.note ? ` for ${fresh.note}` : ''}</span>
                <code>{fresh.code}</code>
                <button class="btn" onclick={() => copy(fresh.code)}><Copy size={14} /> Copy</button>
                <button class="icon-btn" onclick={() => (fresh = null)}><X size={15} /></button>
              </div>
            {/if}

            <div class="table">
              <div class="tr th"><span>Token</span><span>Note</span><span>Role</span><span>Uses</span><span>Expires</span><span></span></div>
              {#each invites as i (i.code)}
                <div class="tr" class:dead={!live(i)} animate:flip={{ duration: 240 }} transition:slide={{ duration: 200 }}>
                  <span><code class="tok" onclick={() => copy(i.code)} role="button" tabindex="0" onkeydown={(e) => e.key === 'Enter' && copy(i.code)}>{i.code}</code></span>
                  <span class="dim">{i.note || '—'}</span>
                  <span>{#if i.role === 'admin'}<span class="pill admin">Admin</span>{:else}<span class="pill">Member</span>{/if}</span>
                  <span>{i.uses}/{i.max_uses || '∞'}</span>
                  <span class="dim">{i.revoked ? 'Revoked' : i.expires ? (i.expires < Date.now() ? 'Expired' : when(i.expires)) : 'Never'}</span>
                  <span class="acts">
                    {#if live(i)}<button class="icon-btn" use:tip={'Revoke'} onclick={() => revoke(i.code)}><Ban size={15} /></button>{/if}
                    <button class="icon-btn" use:tip={'Delete'} onclick={() => delInvite(i.code)}><Trash2 size={15} /></button>
                  </span>
                </div>
              {:else}
                <div class="empty">No tokens yet.</div>
              {/each}
            </div>
          {:else if section === 'users'}
            <div class="hrow">
              <div>
                <h3>People</h3>
                <p class="lead">{users.length} accounts · {users.filter((u) => u.online).length} online</p>
              </div>
              <label class="search"><Search size={15} /><input placeholder="Search" bind:value={query} /></label>
            </div>
            <div class="people">
              {#each shown as u (u.id)}
                <button class="person" class:off={u.disabled} onclick={() => (open = u)} animate:flip={{ duration: 240 }}>
                  <Avatar user={u} size={38} status />
                  <span class="pn">
                    <Name user={u} size={14} />
                    <span class="dim">@{u.username}</span>
                  </span>
                  {#if u.role === 'admin'}<span class="pill admin">Admin</span>{/if}
                  {#if u.disabled}<span class="pill bad">Off</span>{/if}
                  <span class="dim seen">{u.online ? 'Online' : ago(u.seen)}</span>
                </button>
              {/each}
            </div>
          {:else if section === 'audit'}
            <div class="hrow">
              <div>
                <h3>Audit log</h3>
                <p class="lead">Sign-ups, sign-ins and admin actions.</p>
              </div>
              <button class="btn" onclick={() => load('audit')}><RefreshCw size={14} /> Refresh</button>
            </div>
            <div class="log">
              {#each auditItems as a (a.id)}
                <div class="li">
                  <span class="dim t">{when(a.t)}</span>
                  <span class="who">{a.username ?? 'someone'}</span>
                  <span class="act">{a.action}</span>
                  <span class="dim det">{a.detail}</span>
                </div>
              {/each}
            </div>
          {:else if section === 'settings'}
            <h3>Site settings</h3>
            <p class="lead">These apply to everyone.</p>
            <div class="panel">
              <h4><Megaphone size={15} /> Announcement</h4>
              <textarea class="field area" rows="2" maxlength="300" placeholder="Shown at the top of everyone's Veil" bind:value={annText}></textarea>
              <div class="row">
                {#each [['info', 'Info'], ['good', 'Good news'], ['warn', 'Warning']] as [v, l] (v)}
                  <button class="chip" class:on={annTone === v} onclick={() => (annTone = v)}>{l}</button>
                {/each}
                <span class="grow"></span>
                {#if config.announcement}<button class="btn" onclick={() => saveAnn(true)}>Remove</button>{/if}
                <button class="btn primary" disabled={!annText.trim()} onclick={() => saveAnn()}>Post</button>
              </div>
            </div>
            <div class="panel">
              <h4>Community</h4>
              <p class="hint">A Discord invite here shows as Join in everyone’s Settings › About.</p>
              <div class="row">
                <input class="field" bind:value={discordLink} placeholder="https://discord.gg/…" spellcheck="false" />
                <button class="btn primary" disabled={(discordLink.trim() || null) === (config.links?.discord ?? null)} onclick={saveLinks}>Save</button>
              </div>
            </div>
            <div class="panel">
              <h4>Network</h4>
              <p class="hint">What pages and Veil Linux can reach through the relay. Private and home-network addresses are always refused.</p>
              <div class="srow">
                <div><strong>UDP</strong><span>Games, voice and video calls, and faster sites over QUIC.</span></div>
                <Switch checked={config.network?.udp !== false} onchange={(v) => saveNetwork({ udp: v }, v ? 'UDP on' : 'UDP off')} />
              </div>
              <p class="hint">Blocked ports, by number or range. None by default, like any Linux machine. Port 25 sends email: if anyone you don't trust has an account, blocking it keeps the Pi off spam blocklists.</p>
              <div class="row">
                <input class="field" bind:value={blockedPorts} placeholder="None (e.g. 25, 465, 6000-6010)" spellcheck="false" />
                <button class="btn primary" disabled={blockedPorts.trim() === portsText(config.network?.blockedPorts)} onclick={() => saveNetwork({ blockedPorts }, 'Blocked ports saved')}>Save</button>
              </div>
            </div>
            <div class="panel">
              <h4>Features</h4>
              {#each FEATURES as [k, label, desc] (k)}
                <div class="srow">
                  <div><strong>{label}</strong><span>{desc}</span></div>
                  <Switch checked={config.features?.[k] !== false} onchange={(v) => setFeature(k, v)} />
                </div>
              {/each}
            </div>
          {/if}
        </div>
      {/key}
    </div>
  </div>

  {#if open}
    <div class="scrim" transition:fade={{ duration: 180 }} onpointerdown={(e) => e.target === e.currentTarget && (open = null)} role="presentation">
      <aside class="drawer" transition:fly={{ x: 40, duration: 320, easing: cubicOut }}>
        <button class="icon-btn close" onclick={() => (open = null)}><X size={16} /></button>
        <ProfileCard user={open} width={340} />
        <div class="facts">
          <span>Joined {new Date(open.created).toLocaleDateString()}</span>
          <span>Last seen {open.online ? 'now' : ago(open.seen)}</span>
          <span>{open.sessions} signed-in device{open.sessions === 1 ? '' : 's'}</span>
          <span>Token {open.invite === 'relay-key' ? 'relay key' : open.invite}</span>
        </div>
        {#if open.id !== account.user.id}
          <div class="ops">
            {#if open.role === 'admin'}
              <button class="op" onclick={() => update({ role: 'member' }, 'No longer an admin')}><ShieldOff size={15} /> Remove admin</button>
            {:else}
              <button class="op" onclick={() => update({ role: 'admin' }, 'Now an admin')}><ShieldCheck size={15} /> Make admin</button>
            {/if}
            <button class="op" onclick={() => update({ signOut: true }, 'Signed out everywhere')}><LogOut size={15} /> Sign out everywhere</button>
            <button class="op" onclick={() => update({ disabled: !open.disabled }, open.disabled ? 'Turned on' : 'Turned off')}><Ban size={15} /> {open.disabled ? 'Turn account on' : 'Turn account off'}</button>
            <button class="op" onclick={() => update({ clearProfile: true }, 'Profile cleared')}><X size={15} /> Clear profile</button>
            <div class="pwrow">
              <input class="field grow" type="text" placeholder="New password" bind:value={newPw} />
              <button class="btn" disabled={newPw.length < 6} onclick={() => update({ password: newPw }, 'Password set').then(() => (newPw = ''))}><Key size={14} /> Set</button>
            </div>
            <button class="op bad" onclick={() => (confirm = open)}><Trash2 size={15} /> Delete account</button>
          </div>
        {:else}
          <p class="dim selfnote">This is you.</p>
        {/if}
      </aside>
    </div>
  {/if}

  {#if confirm}
    <Modal onclose={() => (confirm = null)} width={360} label="Delete account">
      <div class="mm">
        <strong>Delete {confirm.display}?</strong>
        <p class="dim">Their account, profile, synced data and images are removed. This can't be undone.</p>
        <div class="row end">
          <button class="btn" onclick={() => (confirm = null)}>Cancel</button>
          <button class="btn primary bad" onclick={removeUser}>Delete</button>
        </div>
      </div>
    </Modal>
  {/if}
{/if}

<style>
  .page {
    position: absolute;
    inset: 0;
    overflow: auto;
    display: flex;
    gap: 34px;
    padding: 34px 40px 80px;
    background: var(--bg);
  }
  .main {
    flex: 1;
    min-width: 0;
    max-width: 980px;
  }
  .page.embedded {
    position: static;
    padding: 0;
    overflow: visible;
    background: none;
  }
  .denied {
    position: absolute;
    inset: 0;
    display: grid;
    place-content: center;
    justify-items: center;
    gap: 6px;
    color: var(--muted);
    background: var(--bg);
  }
  .denied h3 {
    margin: 8px 0 0;
    color: var(--text);
  }
  .denied p {
    margin: 0;
  }
  h3 {
    margin: 0;
    font-size: 22px;
    font-weight: 700;
    letter-spacing: -0.015em;
  }
  h4 {
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 0 0 12px;
    font-size: 13px;
    font-weight: 650;
  }
  .lead {
    margin: 4px 0 22px;
    color: var(--muted);
  }
  .dim {
    color: var(--muted);
  }
  .hrow {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;
  }
  .stats {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 12px;
    margin-bottom: 14px;
  }
  .stat {
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: 16px;
    border-radius: 14px;
    background: var(--surface);
    border: 1px solid var(--line);
    animation: rise 420ms var(--ease) both;
  }
  .stat:nth-child(2) {
    animation-delay: 50ms;
  }
  .stat:nth-child(3) {
    animation-delay: 100ms;
  }
  .stat:nth-child(4) {
    animation-delay: 150ms;
  }
  @keyframes rise {
    from {
      opacity: 0;
      transform: translateY(8px);
    }
  }
  .sl {
    font-size: 12px;
    color: var(--muted);
  }
  .sn {
    font-size: 28px;
    font-weight: 700;
    letter-spacing: -0.02em;
    font-variant-numeric: tabular-nums;
  }
  .ss {
    font-size: 12px;
    color: var(--faint);
  }
  .panels {
    display: grid;
    grid-template-columns: 1.3fr 1fr;
    gap: 12px;
  }
  .panel {
    padding: 16px;
    margin-bottom: 12px;
    border-radius: 14px;
    background: var(--surface);
    border: 1px solid var(--line);
  }
  dl {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 7px 16px;
    margin: 0;
  }
  dt {
    color: var(--muted);
  }
  dd {
    margin: 0;
    font-variant-numeric: tabular-nums;
  }
  .meter {
    height: 6px;
    margin-top: 14px;
    border-radius: 99px;
    background: var(--surface2);
    overflow: hidden;
  }
  .meter i {
    display: block;
    height: 100%;
    border-radius: 99px;
    background: var(--text);
    transition: width 800ms var(--ease);
  }
  .skel {
    height: 200px;
    border-radius: 14px;
    background: linear-gradient(90deg, var(--surface) 30%, var(--surface2) 50%, var(--surface) 70%) 0 0 / 300% 100%;
    animation: sk 1.4s linear infinite;
  }
  @keyframes sk {
    to {
      background-position: -150% 0;
    }
  }
  .create {
    display: flex;
    gap: 8px;
    align-items: center;
    flex-wrap: wrap;
  }
  .field {
    height: 36px;
    border-radius: 10px;
  }
  select.field {
    padding-right: 8px;
  }
  .grow {
    flex: 1;
    min-width: 0;
  }
  .field.area {
    width: 100%;
    height: auto;
    padding: 9px 11px;
    resize: vertical;
    margin-bottom: 10px;
  }
  .fresh {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 14px;
    margin-bottom: 12px;
    border-radius: 14px;
    background: var(--surface2);
    border: 1px solid color-mix(in srgb, var(--text) 25%, transparent);
  }
  .fresh span {
    color: var(--muted);
  }
  .fresh code {
    flex: 1;
    font-family: var(--mono);
    font-size: 18px;
    letter-spacing: 0.06em;
  }
  .table {
    border-radius: 14px;
    border: 1px solid var(--line);
    overflow: hidden;
  }
  .tr {
    display: grid;
    grid-template-columns: 170px 1fr 90px 70px 130px 80px;
    align-items: center;
    gap: 10px;
    min-height: 46px;
    padding: 0 14px;
    background: var(--surface);
    transition: opacity var(--t);
  }
  .tr + .tr {
    border-top: 1px solid var(--line);
  }
  .tr.th {
    min-height: 36px;
    background: var(--surface2);
    font-size: 11.5px;
    font-weight: 600;
    color: var(--muted);
  }
  .tr.dead {
    opacity: 0.45;
  }
  .tok {
    font-family: var(--mono);
    cursor: copy;
    padding: 3px 6px;
    border-radius: 6px;
  }
  .tok:hover {
    background: var(--hover);
  }
  .acts {
    display: flex;
    justify-content: flex-end;
    gap: 2px;
  }
  .empty {
    padding: 30px;
    text-align: center;
    color: var(--faint);
    background: var(--surface);
  }
  .pill {
    display: inline-block;
    font-size: 11px;
    font-weight: 600;
    padding: 2px 8px;
    border-radius: 99px;
    background: var(--raised);
    color: var(--muted);
  }
  .pill.admin {
    background: var(--text);
    color: var(--bg);
  }
  .pill.bad {
    background: transparent;
    box-shadow: inset 0 0 0 1px var(--line);
    color: var(--faint);
  }
  .search {
    display: flex;
    align-items: center;
    gap: 8px;
    height: 36px;
    width: 240px;
    padding: 0 12px;
    border-radius: 10px;
    background: var(--surface);
    border: 1px solid var(--line);
    color: var(--faint);
  }
  .search input {
    flex: 1;
    min-width: 0;
    background: none;
    border: 0;
    outline: none;
  }
  .people {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 8px;
  }
  .person {
    display: flex;
    align-items: center;
    gap: 11px;
    padding: 10px 12px;
    border-radius: 12px;
    background: var(--surface);
    border: 1px solid var(--line);
    text-align: left;
    transition:
      transform var(--t) var(--spring),
      background var(--t-fast);
  }
  .person:hover {
    transform: translateY(-2px);
    background: var(--surface2);
  }
  .person.off {
    opacity: 0.5;
  }
  .pn {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
  }
  .pn .dim {
    font-size: 12px;
  }
  .seen {
    font-size: 11.5px;
  }
  .log {
    border-radius: 14px;
    border: 1px solid var(--line);
    background: var(--surface);
    overflow: hidden;
  }
  .li {
    display: grid;
    grid-template-columns: 130px 140px 130px 1fr;
    gap: 10px;
    padding: 9px 14px;
    font-size: 12.5px;
  }
  .li + .li {
    border-top: 1px solid var(--line);
  }
  .who {
    font-weight: 600;
  }
  .det {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .hint {
    margin: -4px 0 10px;
    font-size: 12.5px;
    color: var(--muted);
  }
  .row .field {
    flex: 1;
    min-width: 0;
  }
  .row {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .row.end {
    justify-content: flex-end;
  }
  .chip {
    height: 30px;
    padding: 0 12px;
    border-radius: 99px;
    background: var(--surface2);
    border: 1px solid var(--line);
    color: var(--muted);
    font-weight: 500;
  }
  .chip.on {
    background: var(--text);
    color: var(--bg);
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
  .btn:disabled {
    opacity: 0.45;
    pointer-events: none;
  }
  .scrim {
    position: absolute;
    inset: 0;
    z-index: 40;
    background: rgba(0, 0, 0, 0.35);
    backdrop-filter: blur(2px);
  }
  .drawer {
    position: absolute;
    top: 12px;
    right: 12px;
    bottom: 12px;
    width: 372px;
    overflow: auto;
    padding: 16px;
    border-radius: 18px;
    background: var(--surface);
    border: 1px solid var(--line);
    box-shadow: var(--shadow);
  }
  .close {
    position: absolute;
    top: 22px;
    right: 22px;
    z-index: 5;
    background: rgba(0, 0, 0, 0.35);
    color: #fff;
  }
  .facts {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin: 14px 0;
  }
  .facts span {
    font-size: 11.5px;
    padding: 4px 9px;
    border-radius: 99px;
    background: var(--surface2);
    color: var(--muted);
  }
  .ops {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .op {
    display: flex;
    align-items: center;
    gap: 10px;
    height: 38px;
    padding: 0 12px;
    border-radius: 10px;
    color: var(--muted);
    text-align: left;
    font-weight: 500;
  }
  .op:hover {
    background: var(--hover);
    color: var(--text);
  }
  .op.bad,
  .bad {
    color: #ff8f8f;
  }
  .btn.primary.bad {
    background: #e5484d;
    color: #fff;
  }
  .pwrow {
    display: flex;
    gap: 8px;
    padding: 6px 0;
  }
  .selfnote {
    text-align: center;
  }
  .mm {
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .mm p {
    margin: 0 0 8px;
  }
</style>
