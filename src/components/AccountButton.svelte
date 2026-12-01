<script>
  // The signed-in user's picture at the foot of the rail, opening a small card: status, profile, admin, sign out.
  import { scale, fade } from 'svelte/transition';
  import { cubicOut } from 'svelte/easing';
  import { account, updateMe, logout, isAdmin } from '../lib/account.svelte.js';
  import { newTab } from '../lib/tabs.svelte.js';
  import { tip } from '../lib/tooltip.js';
  import Avatar from './profile/Avatar.svelte';
  import Name from './profile/Name.svelte';
  import { CircleUser, ShieldCheck, LogOut, Palette, ChevronRight } from '@lucide/svelte';

  let open = $state(false);
  let root = $state();
  const me = $derived(account.user);
  const STATUSES = [['online', 'Online', '#3ecf7a'], ['idle', 'Idle', '#f0b232'], ['dnd', 'Do not disturb', '#f0475a'], ['invisible', 'Invisible', '#6b6d80']];
  const st = $derived(me?.profile?.status || 'online');

  async function setStatus(s) {
    if (me) me.profile.status = s;
    try {
      await updateMe({ profile: { status: s } });
    } catch {}
  }
  function go(url) {
    open = false;
    newTab(url);
  }
</script>

<svelte:window onpointerdown={(e) => open && !root?.contains(e.target) && (open = false)} onkeydown={(e) => e.key === 'Escape' && (open = false)} />

<div class="acct" bind:this={root}>
  <button class="me" class:open onclick={() => (open = !open)} use:tip={open ? '' : { label: me?.display ?? 'Account', side: 'left', delay: 350 }} aria-label="Account">
    <Avatar user={{ ...me, status: st === 'invisible' ? 'offline' : st }} size={30} status ring="var(--chrome-solid)" decoration={false} />
  </button>

  {#if open && me}
    <div class="pop" transition:scale={{ start: 0.94, duration: 220, easing: cubicOut }}>
      <div class="top">
        <Avatar user={{ ...me, status: st === 'invisible' ? 'offline' : st }} size={44} status />
        <div class="who">
          <Name user={me} size={15} />
          <span>@{me.username}</span>
        </div>
      </div>
      <div class="sts">
        {#each STATUSES as [v, label, c] (v)}
          <button class="s" class:on={st === v} onclick={() => setStatus(v)}><i style:background={c}></i>{label}</button>
        {/each}
      </div>
      <div class="sep"></div>
      <button class="item" onclick={() => go('shroud://account/profile')}><Palette size={15} /> Edit profile <ChevronRight size={14} class="chev" /></button>
      <button class="item" onclick={() => go('shroud://account/account')}><CircleUser size={15} /> Account <ChevronRight size={14} class="chev" /></button>
      {#if isAdmin()}
        <button class="item" onclick={() => go('shroud://admin')}><ShieldCheck size={15} /> Admin <ChevronRight size={14} class="chev" /></button>
      {/if}
      <div class="sep"></div>
      <button class="item bad" onclick={logout}><LogOut size={15} /> Sign out</button>
    </div>
  {/if}
</div>

<style>
  .acct {
    position: relative;
  }
  .me {
    display: grid;
    place-items: center;
    width: 38px;
    height: 38px;
    border-radius: 12px;
    transition:
      background var(--t-fast),
      transform var(--t) var(--spring);
  }
  .me:hover,
  .me.open {
    background: var(--hover);
  }
  .me:active {
    transform: scale(0.9);
  }
  .pop {
    position: absolute;
    right: calc(100% + 10px);
    bottom: 0;
    z-index: 60;
    width: 250px;
    padding: 8px;
    border-radius: 16px;
    background: color-mix(in srgb, var(--surface) 96%, transparent);
    border: 1px solid var(--line);
    box-shadow: 0 20px 50px -12px rgba(0, 0, 0, 0.6);
    backdrop-filter: blur(14px);
    transform-origin: right bottom;
  }
  .top {
    display: flex;
    align-items: center;
    gap: 11px;
    padding: 6px 6px 10px;
  }
  .who {
    min-width: 0;
    display: flex;
    flex-direction: column;
  }
  .who span {
    font-size: 12px;
    color: var(--muted);
  }
  .sts {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 3px;
  }
  .s {
    display: flex;
    align-items: center;
    gap: 7px;
    height: 30px;
    padding: 0 8px;
    border-radius: 8px;
    font-size: 12px;
    color: var(--muted);
    text-align: left;
    white-space: nowrap;
  }
  .s:hover {
    background: var(--hover);
    color: var(--text);
  }
  .s.on {
    background: var(--hover);
    color: var(--text);
  }
  .s i {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    flex: none;
  }
  .sep {
    height: 1px;
    margin: 6px 4px;
    background: var(--line);
  }
  .item {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    height: 34px;
    padding: 0 9px;
    border-radius: 9px;
    color: var(--muted);
    text-align: left;
  }
  .item:hover {
    background: var(--hover);
    color: var(--text);
  }
  .item :global(.chev) {
    margin-left: auto;
    color: var(--faint);
  }
  .bad:hover {
    color: #ff8f8f;
  }
</style>
