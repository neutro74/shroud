<script>
  // Shroud's own pages, by name (shroud://<name>/<rest>).
  import { fade } from 'svelte/transition';
  import Account from './Account.svelte';
  import Admin from './Admin.svelte';
  import Chat from './Chat.svelte';
  import Soon from './Soon.svelte';

  let { page } = $props();
  const VIEWS = { account: Account, admin: Admin, chat: Chat };
  const View = $derived(VIEWS[page.name] ?? Soon);
</script>

{#key page.name}
  <div class="ip" in:fade={{ duration: 180 }}>
    <View rest={page.rest} {page} />
  </div>
{/key}

<style>
  .ip {
    position: absolute;
    inset: 0;
    z-index: 2;
    background: var(--bg);
    border-radius: inherit;
    overflow: hidden;
  }
</style>
