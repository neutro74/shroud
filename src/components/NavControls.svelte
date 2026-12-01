<script>
  import { isInternal, pageOf } from '../lib/pages.js';
  import { tip } from '../lib/tooltip.js';
  import { activeTab, peekLive } from '../lib/tabs.svelte.js';
  import { frameAction } from '../lib/frames.js';
  import { HOME } from '../lib/url.js';
  import { ArrowLeft, ArrowRight, RotateCw, X } from '@lucide/svelte';

  const tab = $derived(activeTab());
  const site = $derived(tab && !isInternal(tab.url));
  const loading = $derived(tab ? peekLive(tab.id).loading : false);
  let spin = $state(0);
</script>

<div class="nav">
  <button class="icon-btn" use:tip={'Back'} disabled={!site} onclick={() => frameAction('back')}><ArrowLeft size={16} strokeWidth={1.8} /></button>
  <button class="icon-btn" use:tip={'Forward'} disabled={!site} onclick={() => frameAction('forward')}><ArrowRight size={16} strokeWidth={1.8} /></button>
  {#if loading}
    <button class="icon-btn" use:tip={'Stop'} onclick={() => frameAction('stop')}><X size={16} strokeWidth={1.8} /></button>
  {:else}
    <button
      class="icon-btn reload"
      use:tip={{ label: 'Reload', keys: 'Alt+R' }}
      disabled={!site}
      onclick={() => {
        spin++;
        frameAction('reload');
      }}
    >
      <span class="r" style:--turns={spin}><RotateCw size={15} strokeWidth={1.8} /></span>
    </button>
  {/if}
</div>

<style>
  .nav {
    display: flex;
    align-items: center;
    gap: 2px;
  }
  .r {
    display: grid;
    transform: rotate(calc(var(--turns) * 1turn));
    transition: transform 600ms var(--ease);
  }
</style>
