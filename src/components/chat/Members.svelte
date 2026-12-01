<script>
  // Everyone, online first, with admins and moderators marked.
  import { fly } from 'svelte/transition';
  import { flip } from 'svelte/animate';
  import { chat, userOf, loadMembers } from '../../lib/chat.svelte.js';
  import Avatar from '../profile/Avatar.svelte';
  import Name from '../profile/Name.svelte';
  import { ShieldCheck, Shield } from '@lucide/svelte';

  let { onuser } = $props();
  $effect(() => {
    loadMembers().catch(() => {});
  });
  const list = $derived(chat.members ?? []);
  const RANK = { admin: 0, mod: 1, member: 2 };
  const sorted = $derived(
    [...list].sort((a, b) => RANK[a.role] - RANK[b.role] || (userOf(a.id)?.display ?? '').localeCompare(userOf(b.id)?.display ?? '')),
  );
  const online = $derived(sorted.filter((m) => (userOf(m.id)?.status ?? 'offline') !== 'offline'));
  const offline = $derived(sorted.filter((m) => (userOf(m.id)?.status ?? 'offline') === 'offline'));
</script>

<aside class="members" transition:fly={{ x: 20, duration: 260 }}>
  {#each [['Online', online], ['Offline', offline]] as [label, group] (label)}
    {#if group.length}
      <h5>{label} — {group.length}</h5>
      {#each group as m (m.id)}
        {@const u = userOf(m.id)}
        <button class="mem" class:off={label === 'Offline'} onclick={(e) => onuser(u, e, m.role)} animate:flip={{ duration: 260 }}>
          <Avatar user={u} size={32} status decoration={label === 'Online'} />
          <span class="nm">
            <span class="top">
              <Name user={u} size={13.5} weight={550} />
              {#if m.role === 'admin'}<ShieldCheck size={12} class="crown" />{:else if m.role === 'mod'}<Shield size={12} class="mod" />{/if}
            </span>
            {#if u?.profile?.customStatus}<span class="cs">{u.profile.emoji ?? ''} {u.profile.customStatus}</span>{/if}
          </span>
        </button>
      {/each}
    {/if}
  {/each}
</aside>

<style>
  .members {
    width: 240px;
    flex: none;
    overflow-y: auto;
    padding: 14px 10px;
    border-left: 1px solid var(--line);
  }
  h5 {
    margin: 12px 8px 6px;
    font-size: 11px;
    font-weight: 650;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--faint);
  }
  h5:first-child {
    margin-top: 0;
  }
  .mem {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    padding: 5px 8px;
    border-radius: 10px;
    text-align: left;
    transition: background var(--t-fast);
  }
  .mem:hover {
    background: var(--hover);
  }
  .mem.off {
    opacity: 0.45;
  }
  .mem.off:hover {
    opacity: 0.8;
  }
  .nm {
    min-width: 0;
    display: flex;
    flex-direction: column;
  }
  .top {
    display: flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
  }
  .top :global(.crown) {
    color: #f0b232;
    flex: none;
  }
  .top :global(.mod) {
    color: #6bc5ff;
    flex: none;
  }
  .cs {
    font-size: 11.5px;
    color: var(--muted);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
</style>
