<script>
  // A person's profile card, popped up beside whatever was clicked, with a message button.
  import { scale } from 'svelte/transition';
  import { cubicOut } from 'svelte/easing';
  import ProfileCard from '../profile/ProfileCard.svelte';
  import { openDm } from '../../lib/chat.svelte.js';
  import { account } from '../../lib/account.svelte.js';
  import { MessageSquare } from '@lucide/svelte';

  let { user, x, y, onclose, role = null, extra = null } = $props();
  let el = $state();
  let pos = $state({ left: 0, top: 0 });
  $effect(() => {
    if (!el) return;
    const r = el.getBoundingClientRect();
    pos = { left: Math.max(8, Math.min(x, innerWidth - r.width - 8)), top: Math.max(8, Math.min(y, innerHeight - r.height - 8)) };
  });
</script>

<svelte:window onpointerdown={(e) => !el?.contains(e.target) && onclose()} onkeydown={(e) => e.key === 'Escape' && onclose()} />

<div class="pop" bind:this={el} style:left="{pos.left}px" style:top="{pos.top}px" transition:scale={{ start: 0.95, duration: 200, easing: cubicOut }}>
  <ProfileCard {user} width={320} compact>
    {#if role && role !== 'member'}<span class="role">{role === 'admin' ? 'Admin' : 'Moderator'}</span>{/if}
    {#if extra}{@render extra()}{/if}
    {#if user.id !== account.user?.id}
      <button class="btn primary msg" onclick={() => (openDm(user.id), onclose())}><MessageSquare size={14} /> Message</button>
    {/if}
  </ProfileCard>
</div>

<style>
  .pop {
    position: fixed;
    z-index: 700;
  }
  .msg {
    flex: 1;
    height: 34px;
  }
  .role {
    align-self: center;
    font-size: 11.5px;
    font-weight: 600;
    padding: 3px 9px;
    border-radius: 99px;
    background: var(--raised);
    color: var(--muted);
  }
</style>
