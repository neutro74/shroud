<script>
  // A person's profile, coming out of the window's right edge with a message button.
  import ProfileCard from '../profile/ProfileCard.svelte';
  import EdgePanel from '../ui/EdgePanel.svelte';
  import { openDm } from '../../lib/chat.svelte.js';
  import { account } from '../../lib/account.svelte.js';
  import { MessageSquare } from '@lucide/svelte';

  let { user, onclose, role = null, extra = null } = $props();
  let box = $state();
</script>

<svelte:window onpointerdown={(e) => box && !box.contains(e.target) && !e.target.closest?.('.mem, .avb, .nb, .vu, .mea, .who, .rn') && onclose()} onkeydown={(e) => e.key === 'Escape' && onclose()} />

<EdgePanel edge="right" radius={26} class="user-panel" label="Profile">
  <div class="wrap" bind:this={box}>
    <ProfileCard {user} width={330}>
      {#if role && role !== 'member'}<span class="role">{role === 'admin' ? 'Admin' : 'Moderator'}</span>{/if}
      {#if extra}{@render extra()}{/if}
      {#if user.id !== account.user?.id}
        <button class="btn primary msg" onclick={() => (openDm(user.id), onclose())}><MessageSquare size={14} /> Message</button>
      {/if}
    </ProfileCard>
  </div>
</EdgePanel>

<style>
  :global(.user-panel) {
    top: 50%;
    translate: 0 -50%;
  }
  .wrap {
    padding: 12px 12px 12px 14px;
  }
  .wrap :global(.card) {
    border: 0;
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
