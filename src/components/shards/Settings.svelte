<script>
  // The Settings Shard: your account, Veil's own settings, and (for admins) the admin tools, in one place.
  import { setContext } from 'svelte';
  import { fly } from 'svelte/transition';
  import { cubicOut } from 'svelte/easing';
  import { ui } from '../../lib/state.svelte.js';
  import { isAdmin, logout, account } from '../../lib/account.svelte.js';
  import Avatar from '../profile/Avatar.svelte';
  import SideNav from '../pages/SideNav.svelte';
  import Account from '../pages/Account.svelte';
  import Admin from '../pages/Admin.svelte';
  import Appearance from '../settings/Appearance.svelte';
  import Backdrop from '../settings/Backdrop.svelte';
  import StartPage from '../settings/StartPage.svelte';
  import Tabs from '../settings/Tabs.svelte';
  import Engine from '../settings/Engine.svelte';
  import AssistantSettings from '../settings/AssistantSettings.svelte';
  import Cloak from '../settings/Cloak.svelte';
  import Data from '../settings/Data.svelte';
  import Shortcuts from '../settings/Shortcuts.svelte';
  import About from '../settings/About.svelte';
  import { Palette, UserRound, Link2, MonitorSmartphone, RefreshCw, Paintbrush, Image, PanelTop, Rows3, Cpu, Sparkles, Ghost, Database, Keyboard, Info, Gauge, KeyRound, Users, ScrollText, SlidersHorizontal, LogOut, Search, X } from '@lucide/svelte';

  // Searching looks through every Veil section at once (rows that don't match hide themselves).
  const filter = $state({ q: '' });
  setContext('settings-filter', filter);

  const VEIL = {
    appearance: ['Appearance', Paintbrush, Appearance, 'Theme, layout and how Veil feels.'],
    background: ['Background', Image, Backdrop, 'What sits behind Home and the sign-in screen.'],
    start: ['Start page', PanelTop, StartPage, 'The clock, search and shortcuts on a new tab.'],
    tabs: ['Tabs', Rows3, Tabs, 'How tabs open, close and come back.'],
    engine: ['Engine', Cpu, Engine, 'The proxy behind the browser, and its connection.'],
    assistant: ['Assistant', Sparkles, AssistantSettings, 'How the assistant answers, and what it may do.'],
    cloak: ['Cloaking', Ghost, Cloak, 'Look like another site when someone glances over.'],
    data: ['Data', Database, Data, 'Back up, restore and clear what Veil keeps.'],
    shortcuts: ['Shortcuts', Keyboard, Shortcuts, 'Every key Veil listens for.'],
    about: ['About', Info, About, 'Version, updates and credits.'],
  };
  const ACCOUNT = { profile: ['Profile', Palette], account: ['My account', UserRound], links: ['Connections', Link2], devices: ['Devices', MonitorSmartphone], sync: ['Sync', RefreshCw] };
  const ADMIN = { 'admin-overview': ['Overview', Gauge], 'admin-tokens': ['Access tokens', KeyRound], 'admin-users': ['People', Users], 'admin-audit': ['Audit log', ScrollText], 'admin-settings': ['Site settings', SlidersHorizontal] };

  const items = $derived([
    { heading: 'Account', id: 'h1' },
    ...Object.entries(ACCOUNT).map(([id, [label, icon]]) => ({ id, label, icon })),
    { heading: 'Veil', id: 'h2' },
    ...Object.entries(VEIL).map(([id, [label, icon]]) => ({ id, label, icon })),
    ...(isAdmin() ? [{ heading: 'Admin', id: 'h3' }, ...Object.entries(ADMIN).map(([id, [label, icon]]) => ({ id, label, icon }))] : []),
  ]);
  const valid = (id) => id in ACCOUNT || id in VEIL || (id in ADMIN && isAdmin());
  let section = $state(valid(ui.section) ? ui.section : 'appearance');
  $effect(() => {
    if (valid(ui.section)) section = ui.section;
  });
  $effect(() => {
    ui.section = section;
    filter.q = '';
  });
  const meta = $derived(VEIL[section] ?? ACCOUNT[section] ?? ADMIN[section]);
  const searching = $derived(filter.q.trim().length > 0);
  const me = $derived(account.user);
</script>

<div class="set">
  <aside class="nav">
    {#if me}
      <button class="me" class:on={section === 'profile'} onclick={() => (section = 'profile')}>
        <Avatar user={me} size={40} status />
        <span class="mt"><b>{me.display}</b><em>@{me.username}</em></span>
      </button>
    {/if}
    <label class="srch">
      <Search size={14} strokeWidth={1.8} />
      <input bind:value={filter.q} placeholder="Search settings" spellcheck="false" />
      {#if searching}<button onclick={() => (filter.q = '')} aria-label="Clear"><X size={13} /></button>{/if}
    </label>
    <SideNav {items} bind:value={section}>
      <button class="out" onclick={logout}><LogOut size={15} /> Sign out</button>
    </SideNav>
  </aside>
  <main class="body">
    {#key searching ? '?' : section}
      <div class="content" in:fly={{ y: 12, duration: 340, easing: cubicOut }}>
        {#if searching}
          <header class="hd"><h1>Results</h1><p>Settings matching “{filter.q.trim()}”.</p></header>
          {#each Object.entries(VEIL) as [id, [label, , V]] (id)}
            <section class="found"><h2>{label}</h2><div class="veil"><V /></div></section>
          {/each}
        {:else if section in ACCOUNT}
          <Account embedded rest={section} />
        {:else if section in ADMIN}
          <Admin embedded rest={section.slice(6)} />
        {:else if meta}
          {@const V = meta[2]}
          {@const I = meta[1]}
          <header class="hd">
            <span class="hi"><I size={20} strokeWidth={1.7} /></span>
            <div><h1>{meta[0]}</h1><p>{meta[3]}</p></div>
          </header>
          <div class="veil"><V /></div>
        {/if}
      </div>
    {/key}
  </main>
</div>

<style>
  .set {
    position: absolute;
    inset: 0;
    display: flex;
  }
  .nav {
    width: 272px;
    flex: none;
    display: flex;
    flex-direction: column;
    gap: 10px;
    overflow-y: auto;
    padding: 22px 14px 24px;
    background: color-mix(in srgb, var(--text) 2.5%, transparent);
  }
  .nav :global(.sn) {
    width: 100%;
    position: relative;
  }
  .me {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px;
    border-radius: 16px;
    text-align: left;
    transition: background var(--t);
  }
  .me:hover,
  .me.on {
    background: var(--hover);
  }
  .mt {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }
  .mt b {
    font-size: 14.5px;
    font-weight: 650;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .mt em {
    font-style: normal;
    font-size: 12.5px;
    color: var(--muted);
  }
  .srch {
    display: flex;
    align-items: center;
    gap: 9px;
    height: 36px;
    margin: 0 2px 4px;
    padding: 0 10px 0 12px;
    border-radius: 11px;
    background: color-mix(in srgb, var(--text) 5%, transparent);
    color: var(--faint);
    transition: box-shadow var(--t);
  }
  .srch:focus-within {
    box-shadow: 0 0 0 1px color-mix(in srgb, var(--text) 18%, transparent);
  }
  .srch input {
    flex: 1;
    min-width: 0;
    background: none;
    border: 0;
    outline: none;
    color: var(--text);
  }
  .srch button {
    display: grid;
    place-items: center;
    color: var(--muted);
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
  .body {
    position: relative;
    flex: 1;
    min-width: 0;
    overflow-y: auto;
  }
  .content {
    max-width: 760px;
    margin: 0 auto;
    padding: 44px 40px 120px;
  }
  .hd {
    display: flex;
    align-items: center;
    gap: 16px;
    margin-bottom: 26px;
  }
  .hi {
    display: grid;
    place-items: center;
    width: 46px;
    height: 46px;
    flex: none;
    border-radius: 15px;
    background:
      radial-gradient(120% 90% at 30% 0%, color-mix(in srgb, var(--text) 14%, transparent), transparent 60%),
      color-mix(in srgb, var(--text) 6%, var(--bg));
    box-shadow: inset 0 1px 0 color-mix(in srgb, var(--text) 12%, transparent);
  }
  h1 {
    margin: 0;
    font-size: 26px;
    font-weight: 700;
    letter-spacing: -0.02em;
  }
  .hd p {
    margin: 3px 0 0;
    color: var(--muted);
    font-size: 13.5px;
  }
  .found h2 {
    margin: 26px 0 0;
    font-size: 15px;
    font-weight: 650;
  }
  .found:not(:has(:global(.row:not(.hidden)))) {
    display: none;
  }
  /* Settings rows here are roomier than in a side panel. */
  .content :global(.group) {
    margin-top: 22px;
  }
  .content :global(.gtitle) {
    margin: 0 6px 8px;
  }
  .content :global(.card) {
    border-radius: 18px;
    background: color-mix(in srgb, var(--text) 3.5%, transparent);
    box-shadow: none;
  }
  .content :global(.row) {
    padding: 15px 20px;
    min-height: 60px;
  }
  .content :global(.row .label) {
    font-size: 14px;
  }
  .content :global(.row .desc) {
    font-size: 12.5px;
  }
</style>
