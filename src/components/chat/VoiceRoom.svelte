<script>
  // A voice channel's stage: everyone in it as a tile that glows while they talk.
  import { scale, fade } from 'svelte/transition';
  import { flip } from 'svelte/animate';
  import { chat, userOf } from '../../lib/chat.svelte.js';
  import { voice, joinVoice, leaveVoice, setMuted, setDeaf, setVolume } from '../../lib/voice.svelte.js';
  import { account } from '../../lib/account.svelte.js';
  import Avatar from '../profile/Avatar.svelte';
  import Name from '../profile/Name.svelte';
  import { Mic, MicOff, Headphones, HeadphoneOff, PhoneOff, Volume2, Phone } from '@lucide/svelte';

  let { channel } = $props();
  const people = $derived(chat.voice[channel.id] ?? []);
  const inHere = $derived(voice.channel === channel.id);
  let volFor = $state(null);
</script>

<div class="room">
  <div class="stage" class:solo={people.length <= 1}>
    {#each people as p (p.id)}
      {@const u = userOf(p.id)}
      <div class="tile" class:talk={voice.speaking[p.id]} animate:flip={{ duration: 300 }} in:scale={{ start: 0.85, duration: 320 }}>
        <div class="av"><Avatar user={u} size={84} /></div>
        <div class="nm">
          <Name user={u} size={14} />
          {#if p.muted}<MicOff size={14} class="st" />{/if}
          {#if p.deaf}<HeadphoneOff size={14} class="st" />{/if}
        </div>
        {#if inHere && p.id !== account.user?.id}
          <button class="vol" onclick={() => (volFor = volFor === p.id ? null : p.id)} aria-label="Volume"><Volume2 size={14} /></button>
          {#if volFor === p.id}
            <input class="slider" type="range" min="0" max="2" step="0.05" value={voice.volume[p.id] ?? 1} oninput={(e) => setVolume(p.id, +e.currentTarget.value)} transition:fade={{ duration: 150 }} />
          {/if}
        {/if}
      </div>
    {/each}
    {#if !people.length}
      <div class="empty" in:fade>
        <span class="ring"><Phone size={26} strokeWidth={1.6} /></span>
        <h3>{channel.name}</h3>
        <p>No one's here yet.</p>
      </div>
    {/if}
  </div>
  <div class="ctrls">
    {#if inHere}
      <button class="c" class:off={voice.muted} onclick={() => setMuted(!voice.muted)} aria-label={voice.muted ? 'Unmute' : 'Mute'}>
        {#if voice.muted}<MicOff size={19} />{:else}<Mic size={19} />{/if}
      </button>
      <button class="c" class:off={voice.deaf} onclick={() => setDeaf(!voice.deaf)} aria-label={voice.deaf ? 'Undeafen' : 'Deafen'}>
        {#if voice.deaf}<HeadphoneOff size={19} />{:else}<Headphones size={19} />{/if}
      </button>
      <button class="c leave" onclick={() => leaveVoice()} aria-label="Leave"><PhoneOff size={19} /></button>
    {:else}
      <button class="join" disabled={voice.joining} onclick={() => joinVoice(channel.id, null, account.user.id)}>
        {#if voice.joining}<span class="spin"></span>{:else}<Phone size={16} />{/if} Join voice
      </button>
    {/if}
  </div>
</div>

<style>
  .room {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
    background: radial-gradient(ellipse at 50% 30%, color-mix(in srgb, var(--surface2) 70%, transparent), transparent 70%);
  }
  .stage {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-wrap: wrap;
    align-content: center;
    justify-content: center;
    gap: 14px;
    padding: 24px;
    overflow: auto;
  }
  .tile {
    position: relative;
    width: 240px;
    height: 170px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 12px;
    border-radius: 18px;
    background: var(--surface);
    border: 1px solid var(--line);
    box-shadow: 0 0 0 0 transparent;
    transition:
      box-shadow 220ms var(--ease),
      border-color 220ms var(--ease);
  }
  .solo .tile {
    width: 320px;
    height: 220px;
  }
  .tile.talk {
    border-color: var(--text);
    box-shadow:
      0 0 0 2px var(--text),
      0 0 36px -8px color-mix(in srgb, var(--text) 60%, transparent);
  }
  /* The avatar of whoever is talking gets a ring that breathes while they talk. */
  .av {
    position: relative;
    border-radius: 50%;
    transition: transform 220ms var(--spring);
  }
  .av::after {
    content: '';
    position: absolute;
    inset: -5px;
    border-radius: 50%;
    border: 2.5px solid var(--text);
    opacity: 0;
    transform: scale(0.92);
    transition:
      opacity 160ms,
      transform 220ms var(--spring);
    pointer-events: none;
  }
  .tile.talk .av {
    transform: scale(1.04);
  }
  .tile.talk .av::after {
    opacity: 1;
    transform: scale(1);
    animation: breathe 1.1s ease-in-out infinite;
  }
  @keyframes breathe {
    50% {
      transform: scale(1.06);
      opacity: 0.55;
    }
  }
  .nm {
    display: flex;
    align-items: center;
    gap: 6px;
    max-width: 90%;
  }
  .nm :global(.st) {
    color: var(--muted);
    flex: none;
  }
  .vol {
    position: absolute;
    top: 8px;
    right: 8px;
    display: grid;
    place-items: center;
    width: 28px;
    height: 28px;
    border-radius: 8px;
    color: var(--faint);
  }
  .vol:hover {
    background: var(--hover);
    color: var(--text);
  }
  .slider {
    position: absolute;
    bottom: 10px;
    width: 70%;
    accent-color: var(--text);
  }
  .empty {
    display: grid;
    justify-items: center;
    gap: 6px;
    color: var(--muted);
  }
  .empty h3 {
    margin: 8px 0 0;
    color: var(--text);
  }
  .empty p {
    margin: 0;
  }
  .ring {
    display: grid;
    place-items: center;
    width: 66px;
    height: 66px;
    border-radius: 50%;
    background: var(--surface);
    border: 1px solid var(--line);
    color: var(--text);
  }
  .ctrls {
    display: flex;
    justify-content: center;
    gap: 12px;
    padding: 18px;
  }
  .c {
    display: grid;
    place-items: center;
    width: 52px;
    height: 52px;
    border-radius: 50%;
    background: var(--surface2);
    border: 1px solid var(--line);
    transition:
      background var(--t-fast),
      transform var(--t) var(--spring);
  }
  .c:hover {
    background: var(--raised);
  }
  .c:active {
    transform: scale(0.9);
  }
  .c.off {
    background: var(--text);
    color: var(--bg);
  }
  .c.leave {
    background: var(--surface2);
    color: var(--text);
  }
  .c.leave:hover {
    color: #ff8f8f;
  }
  .join {
    display: flex;
    align-items: center;
    gap: 8px;
    height: 46px;
    padding: 0 26px;
    border-radius: 99px;
    background: var(--text);
    color: var(--bg);
    font-weight: 600;
    transition:
      transform var(--t) var(--spring),
      filter var(--t-fast);
  }
  .join:hover {
    filter: brightness(1.08);
  }
  .join:active {
    transform: scale(0.95);
  }
  .spin {
    width: 15px;
    height: 15px;
    border-radius: 50%;
    border: 2px solid color-mix(in srgb, var(--bg) 30%, transparent);
    border-top-color: var(--bg);
    animation: spin 700ms linear infinite;
  }
  @keyframes spin {
    to {
      transform: rotate(1turn);
    }
  }
</style>
