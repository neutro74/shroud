<script>
  // Discord's web app through the proxy, kept loaded once opened. Its title gives the unread count: "(3) Discord" or a
  // dot for unread mentions-free messages.
  import { fade } from 'svelte/transition';
  import ProxyFrame from './ui/ProxyFrame.svelte';
  import DiscordGlyph from './icons/DiscordGlyph.svelte';
  import { discord } from '../lib/discord.svelte.js';
  import { newTab } from '../lib/tabs.svelte.js';
  import { go } from '../lib/shards.js';
  import { RotateCw, ExternalLink } from '@lucide/svelte';

  let iframe = $state();
  let slow = $state(false);
  const t = setTimeout(() => (slow = true), 20000);

  // Ready once Discord has drawn its app (not just its loading screen).
  $effect(() => {
    const id = setInterval(() => {
      let d;
      try {
        d = iframe?.contentDocument;
      } catch {
        return;
      }
      if (!d) return;
      const title = d.title || '';
      const m = /^\((\d+)\)/.exec(title);
      discord.unread = m ? Number(m[1]) : 0;
      discord.mention = !!m;
      if (!discord.ready && d.querySelector('[class*="app_"], [class*="sidebar_"], form, [class*="authBox"]')) {
        discord.ready = true;
        clearTimeout(t);
      }
    }, 1000);
    return () => clearInterval(id);
  });
  function reload() {
    discord.ready = false;
    slow = false;
    discord.reload++;
  }
</script>

<div class="df">
  <ProxyFrame url="https://discord.com/app" bind:iframe title="Discord" reloadKey={discord.reload} allow="fullscreen; autoplay; microphone; camera; display-capture; clipboard-read; clipboard-write; screen-wake-lock" />
  {#if !discord.ready}
    <div class="cover" out:fade={{ duration: 360 }}>
      <span class="mark"><DiscordGlyph size={44} /></span>
      <p>Opening Discord</p>
      {#if slow}
        <div class="slow" in:fade>
          <span>This is taking a while.</span>
          <button onclick={reload}><RotateCw size={14} /> Try again</button>
          <button onclick={() => (newTab('https://discord.com/app'), go('browse'))}><ExternalLink size={14} /> Open in a tab</button>
        </div>
      {/if}
    </div>
  {/if}
</div>

<style>
  .df {
    position: absolute;
    inset: 0;
    background: #1a1a1e;
  }
  .df :global(iframe) {
    background: #1a1a1e;
  }
  .cover {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 16px;
    background: var(--bg);
    color: var(--text);
  }
  .mark {
    display: grid;
    place-items: center;
    width: 88px;
    height: 88px;
    border-radius: 28px;
    background: color-mix(in srgb, var(--text) 7%, transparent);
    animation: breathe 1.6s ease-in-out infinite;
  }
  @keyframes breathe {
    50% {
      transform: scale(0.94);
      opacity: 0.7;
    }
  }
  p {
    margin: 0;
    font-size: 14px;
    color: var(--muted);
  }
  .slow {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 6px;
    font-size: 13px;
    color: var(--faint);
  }
  .slow button {
    display: flex;
    align-items: center;
    gap: 6px;
    height: 32px;
    padding: 0 12px;
    border-radius: 99px;
    background: color-mix(in srgb, var(--text) 7%, transparent);
    color: var(--text);
  }
  .slow button:hover {
    background: color-mix(in srgb, var(--text) 12%, transparent);
  }
</style>
