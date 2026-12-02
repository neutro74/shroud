<script>
  // Your picture at the foot of the rail; opens your profile in Settings. Status and signing out are in the
  // Shards menu's bar.
  import { account } from '../lib/account.svelte.js';
  import { openSettings } from '../lib/shards.js';
  import { tip } from '../lib/tooltip.js';
  import Avatar from './profile/Avatar.svelte';
  const me = $derived(account.user);
  const st = $derived(me?.profile?.status === 'invisible' ? 'offline' : me?.profile?.status || 'online');
</script>

<button class="me" onclick={() => openSettings('profile')} use:tip={{ label: me?.display ?? 'Profile', side: 'left', delay: 350 }} aria-label="Profile">
  <Avatar user={{ ...me, status: st }} size={30} status ring="var(--chrome-solid)" />
</button>

<style>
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
  .me:hover {
    background: var(--hover);
  }
  .me:active {
    transform: scale(0.9);
  }
</style>
