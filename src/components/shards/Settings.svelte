<script>
  // The Settings Shard: your account, Veil's own settings, and (for admins) the admin tools, in one place.
  import { setContext } from 'svelte';
  import { fly } from 'svelte/transition';
  import { cubicOut } from 'svelte/easing';
  import { ui } from '../../lib/state.svelte.js';
  import { isAdmin, logout } from '../../lib/account.svelte.js';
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
  import { Palette, UserRound, Link2, MonitorSmartphone, RefreshCw, Paintbrush, Image, PanelTop, Rows3, Cpu, Sparkles, Ghost, Database, Keyboard, Info, Gauge, KeyRound, Users, ScrollText, SlidersHorizontal, LogOut } from '@lucide/svelte';

  setContext('settings-filter', { q: '' });

  const VEIL = {
    appearance: ['Appearance', Paintbrush, Appearance],
    background: ['Background', Image, Backdrop],
    start: ['Start page', PanelTop, StartPage],
    tabs: ['Tabs', Rows3, Tabs],
    engine: ['Engine', Cpu, Engine],
    assistant: ['Assistant', Sparkles, AssistantSettings],
    cloak: ['Cloaking', Ghost, Cloak],
    data: ['Data', Database, Data],
    shortcuts: ['Shortcuts', Keyboard, Shortcuts],
    about: ['About', Info, About],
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
  });
  const View = $derived(VEIL[section]?.[2]);
  const title = $derived((VEIL[section] ?? ACCOUNT[section] ?? ADMIN[section])?.[0]);
</script>

<div class="set">
  <aside class="nav">
    <SideNav {items} bind:value={section} title="Settings">
      <button class="out" onclick={logout}><LogOut size={15} /> Sign out</button>
    </SideNav>
  </aside>
  <main class="body">
    {#key section}
      <div class="content" in:fly={{ y: 10, duration: 300, easing: cubicOut }}>
        {#if section in ACCOUNT}
          <Account embedded rest={section} />
        {:else if section in ADMIN}
          <Admin embedded rest={section.slice(6)} />
        {:else if View}
          <h3>{title}</h3>
          <div class="veil"><View /></div>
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
    width: 250px;
    flex: none;
    overflow-y: auto;
    padding: 28px 14px 28px 20px;
    border-right: 1px solid var(--line);
  }
  .nav :global(.sn) {
    width: 100%;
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
    color: #ff8f8f;
  }
  .body {
    position: relative;
    flex: 1;
    min-width: 0;
    overflow-y: auto;
  }
  .content {
    max-width: 980px;
    padding: 30px 40px 100px;
  }
  h3 {
    margin: 0 0 20px;
    font-size: 22px;
    font-weight: 700;
    letter-spacing: -0.015em;
  }
  .veil {
    max-width: 640px;
  }
</style>
