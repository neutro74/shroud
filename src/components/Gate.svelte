<script>
  // Signing in: everything in Shroud sits behind an account. New accounts need an access token from an admin.
  import { fly, fade, scale } from 'svelte/transition';
  import { cubicOut } from 'svelte/easing';
  import { account, login, signup, checkSession } from '../lib/account.svelte.js';
  import { settings } from '../lib/state.svelte.js';
  import { cleanRelay } from '../lib/engines.js';
  import Logo from './Logo.svelte';
  import { ArrowRight, Eye, EyeOff, KeyRound, AtSign, LockKeyhole, Smile, Server, RotateCw } from '@lucide/svelte';

  let mode = $state('in');
  let username = $state('');
  let password = $state('');
  let display = $state('');
  let token = $state('');
  let showPw = $state(false);
  let busy = $state(false);
  let error = $state('');
  let card = $state();
  let inner = $state();
  let height = $state(0);
  let showServer = $state(false);
  let server = $state(settings.wisp || '');

  $effect(() => {
    if (account.error) error = account.error;
  });

  // The card's height follows its contents, so switching between the two forms glides instead of jumping.
  $effect(() => {
    if (!inner) return;
    const ro = new ResizeObserver(() => (height = inner.offsetHeight));
    ro.observe(inner);
    return () => ro.disconnect();
  });

  async function submit(e) {
    e.preventDefault();
    if (busy || !ready) return;
    error = '';
    busy = true;
    try {
      if (mode === 'in') await login(username.trim(), password);
      else await signup(token.trim(), username.trim(), password, display.trim());
    } catch (err) {
      error = err.message;
      card?.animate([{ transform: 'none' }, { transform: 'translateX(-8px)' }, { transform: 'translateX(7px)' }, { transform: 'translateX(-4px)' }, { transform: 'translateX(2px)' }, { transform: 'none' }], { duration: 440, easing: 'ease-out' });
    } finally {
      busy = false;
    }
  }

  function saveServer() {
    const v = cleanRelay(server);
    settings.wisp = v;
    server = v;
    showServer = false;
  }

  const ready = $derived(mode === 'in' ? username.trim() && password : token.trim() && username.trim() && password.length >= 6);
  const switchTo = (m) => ((mode = m), (error = ''));
</script>

<div class="gate" transition:fade={{ duration: 400 }}>
  <div class="sky" aria-hidden="true">
    <i class="b1"></i><i class="b2"></i><i class="b3"></i>
    <span class="grain"></span>
  </div>

  {#if account.status === 'checking'}
    <div class="checking" in:fade={{ duration: 300, delay: 200 }}>
      <span class="mark pulse"><Logo size={44} /></span>
    </div>
  {:else}
    <div class="col">
      <div class="brand" in:fly={{ y: -14, duration: 640, easing: cubicOut }}>
        <span class="mark"><Logo size={40} /></span>
        <h1>Shroud</h1>
      </div>

      {#if account.status === 'offline'}
        <div class="card" in:scale={{ start: 0.96, duration: 360, easing: cubicOut }}>
          <div class="pad">
            <h2>Can’t reach Shroud</h2>
            <p class="sub">{account.error || 'The Shroud server did not answer.'}</p>
            <button class="go" onclick={() => ((account.status = 'checking'), checkSession())}><RotateCw size={16} /> Try again</button>
          </div>
        </div>
      {:else}
        <form class="card" bind:this={card} onsubmit={submit} style:height={height ? `${height}px` : null} in:fly={{ y: 22, duration: 640, delay: 80, easing: cubicOut }}>
          <div class="pad" bind:this={inner}>
            <div class="tabs" role="tablist">
              <span class="thumb" class:right={mode === 'up'}></span>
              <button type="button" role="tab" aria-selected={mode === 'in'} class:on={mode === 'in'} onclick={() => switchTo('in')}>Sign in</button>
              <button type="button" role="tab" aria-selected={mode === 'up'} class:on={mode === 'up'} onclick={() => switchTo('up')}>Create account</button>
            </div>

            {#key mode}
              <p class="sub" in:fade={{ duration: 220 }}>{mode === 'in' ? 'Welcome back.' : 'Ask an admin for an access token.'}</p>
            {/key}

            <div class="fields">
              {#if mode === 'up'}
                <label class="f" class:filled={token} in:fly={{ y: -8, duration: 300, easing: cubicOut }}>
                  <KeyRound size={16} />
                  <input bind:value={token} autocomplete="off" spellcheck="false" placeholder=" " />
                  <span>Access token</span>
                </label>
              {/if}
              <label class="f" class:filled={username}>
                <AtSign size={16} />
                <input bind:value={username} autocomplete="username" spellcheck="false" autocapitalize="off" placeholder=" " />
                <span>Username</span>
              </label>
              {#if mode === 'up'}
                <label class="f" class:filled={display} in:fly={{ y: -8, duration: 300, delay: 40, easing: cubicOut }}>
                  <Smile size={16} />
                  <input bind:value={display} maxlength="32" placeholder=" " />
                  <span>Display name <em>(optional)</em></span>
                </label>
              {/if}
              <label class="f" class:filled={password}>
                <LockKeyhole size={16} />
                <input bind:value={password} type={showPw ? 'text' : 'password'} autocomplete={mode === 'in' ? 'current-password' : 'new-password'} placeholder=" " />
                <span>Password</span>
                <button type="button" class="eye" onclick={() => (showPw = !showPw)} aria-label={showPw ? 'Hide password' : 'Show password'}>
                  {#if showPw}<EyeOff size={16} />{:else}<Eye size={16} />{/if}
                </button>
              </label>
            </div>

            {#if error}
              <p class="err" in:fly={{ y: -4, duration: 220 }}>{error}</p>
            {/if}

            <button class="go" type="submit" class:ready disabled={busy}>
              {#if busy}
                <span class="spin"></span>
              {:else}
                <span>{mode === 'in' ? 'Sign in' : 'Create account'}</span><ArrowRight size={17} class="arr" />
              {/if}
            </button>
          </div>
        </form>
      {/if}

      <div class="foot" in:fade={{ duration: 500, delay: 300 }}>
        <button type="button" class="server-link" onclick={() => (showServer = !showServer)}><Server size={12} /> Server</button>
        {#if showServer}
          <div class="server" transition:fly={{ y: -4, duration: 200 }}>
            <input bind:value={server} placeholder="Built-in server" spellcheck="false" />
            <button type="button" onclick={saveServer}>Save</button>
          </div>
        {/if}
      </div>
    </div>
  {/if}
</div>

<style>
  .gate {
    position: fixed;
    inset: 0;
    z-index: 900;
    display: grid;
    place-items: center;
    padding: 24px;
    overflow: hidden;
    background: #07070b;
  }
  /* Slow-drifting light behind everything. */
  .sky {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }
  .sky i {
    position: absolute;
    border-radius: 50%;
    filter: blur(90px);
    opacity: 0.55;
  }
  .b1 {
    width: 620px;
    height: 620px;
    left: calc(50% - 560px);
    top: calc(50% - 420px);
    background: radial-gradient(circle, #5b4bff, transparent 65%);
    animation: d1 22s ease-in-out infinite alternate;
  }
  .b2 {
    width: 560px;
    height: 560px;
    left: calc(50% + 40px);
    top: calc(50% - 160px);
    background: radial-gradient(circle, #c24bd6, transparent 65%);
    animation: d2 26s ease-in-out infinite alternate;
  }
  .b3 {
    width: 520px;
    height: 520px;
    left: calc(50% - 300px);
    top: calc(50% + 60px);
    background: radial-gradient(circle, #2a8cff, transparent 65%);
    opacity: 0.4;
    animation: d3 30s ease-in-out infinite alternate;
  }
  @keyframes d1 {
    to {
      transform: translate(160px, 90px) scale(1.15);
    }
  }
  @keyframes d2 {
    to {
      transform: translate(-180px, 70px) scale(0.9);
    }
  }
  @keyframes d3 {
    to {
      transform: translate(120px, -140px) scale(1.2);
    }
  }
  .grain {
    position: absolute;
    inset: 0;
    opacity: 0.06;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  }
  .checking {
    position: relative;
  }
  .col {
    position: relative;
    width: 380px;
    max-width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .brand {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    margin-bottom: 26px;
  }
  .mark {
    display: grid;
    place-items: center;
    width: 68px;
    height: 68px;
    border-radius: 22px;
    color: #fff;
    background: linear-gradient(160deg, rgba(255, 255, 255, 0.16), rgba(255, 255, 255, 0.04));
    border: 1px solid rgba(255, 255, 255, 0.14);
    box-shadow:
      0 20px 50px -14px rgba(91, 75, 255, 0.6),
      inset 0 1px 0 rgba(255, 255, 255, 0.2);
    backdrop-filter: blur(10px);
  }
  .pulse {
    animation: pulse 1.6s ease-in-out infinite;
  }
  @keyframes pulse {
    50% {
      transform: scale(0.93);
      opacity: 0.7;
    }
  }
  h1 {
    margin: 0;
    font-size: 30px;
    font-weight: 750;
    letter-spacing: -0.03em;
    color: #fff;
  }
  .card {
    width: 100%;
    border-radius: 26px;
    background: rgba(18, 18, 26, 0.62);
    border: 1px solid rgba(255, 255, 255, 0.09);
    box-shadow:
      0 40px 100px -30px rgba(0, 0, 0, 0.8),
      inset 0 1px 0 rgba(255, 255, 255, 0.06);
    backdrop-filter: blur(24px) saturate(1.4);
    overflow: hidden;
    transition: height 420ms var(--glide);
  }
  .pad {
    padding: 22px;
  }
  h2 {
    margin: 0;
    font-size: 18px;
    color: #fff;
    text-align: center;
  }
  .tabs {
    position: relative;
    display: grid;
    grid-template-columns: 1fr 1fr;
    padding: 4px;
    border-radius: 14px;
    background: rgba(0, 0, 0, 0.3);
  }
  .tabs button {
    position: relative;
    z-index: 1;
    height: 34px;
    border-radius: 10px;
    color: rgba(255, 255, 255, 0.5);
    font-weight: 600;
    transition: color var(--t);
  }
  .tabs button.on {
    color: #fff;
  }
  .thumb {
    position: absolute;
    top: 4px;
    bottom: 4px;
    left: 4px;
    width: calc(50% - 4px);
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.1);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08);
    transition: transform 420ms var(--glide);
  }
  .thumb.right {
    transform: translateX(100%);
  }
  .sub {
    margin: 16px 2px 14px;
    color: rgba(255, 255, 255, 0.55);
    text-align: center;
  }
  .fields {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  /* Floating labels: the label sits in the field and rises when there's text or focus. */
  .f {
    position: relative;
    display: flex;
    align-items: center;
    gap: 10px;
    height: 54px;
    padding: 0 14px;
    border-radius: 14px;
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.08);
    color: rgba(255, 255, 255, 0.35);
    transition:
      border-color 200ms,
      background 200ms,
      box-shadow 200ms,
      color 200ms;
  }
  .f:focus-within {
    border-color: rgba(160, 150, 255, 0.55);
    background: rgba(255, 255, 255, 0.06);
    box-shadow: 0 0 0 4px rgba(120, 105, 255, 0.14);
    color: rgba(200, 192, 255, 0.9);
  }
  .f input {
    flex: 1;
    min-width: 0;
    height: 100%;
    padding-top: 15px;
    background: none;
    border: 0;
    outline: none;
    color: #fff;
    font-size: 14.5px;
  }
  .f > span {
    position: absolute;
    left: 40px;
    top: 50%;
    translate: 0 -50%;
    font-size: 14px;
    color: rgba(255, 255, 255, 0.45);
    pointer-events: none;
    transform-origin: left center;
    transition:
      top 220ms var(--ease),
      transform 220ms var(--ease),
      color 220ms;
  }
  .f > span em {
    font-style: normal;
    color: rgba(255, 255, 255, 0.3);
  }
  .f:focus-within > span,
  .f.filled > span {
    top: 17px;
    transform: scale(0.78);
    color: rgba(255, 255, 255, 0.55);
  }
  .eye {
    display: grid;
    place-items: center;
    width: 30px;
    height: 30px;
    border-radius: 9px;
    color: rgba(255, 255, 255, 0.4);
  }
  .eye:hover {
    color: #fff;
    background: rgba(255, 255, 255, 0.08);
  }
  .err {
    margin: 12px 0 0;
    padding: 10px 12px;
    border-radius: 12px;
    background: rgba(255, 90, 100, 0.12);
    border: 1px solid rgba(255, 90, 100, 0.25);
    color: #ffb1b7;
    font-size: 13px;
  }
  .go {
    position: relative;
    width: 100%;
    height: 50px;
    margin-top: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    border-radius: 14px;
    background: rgba(255, 255, 255, 0.1);
    color: rgba(255, 255, 255, 0.5);
    font-weight: 650;
    font-size: 15px;
    overflow: hidden;
    transition:
      background 300ms,
      color 300ms,
      transform 220ms var(--spring),
      box-shadow 300ms;
  }
  .go.ready,
  .card:not(form) .go {
    background: linear-gradient(135deg, #f4f3ff, #d9d4ff);
    color: #12101f;
    box-shadow: 0 14px 34px -14px rgba(160, 150, 255, 0.8);
  }
  .go.ready::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(105deg, transparent 35%, rgba(255, 255, 255, 0.65) 50%, transparent 65%);
    transform: translateX(-100%);
    animation: shine 2.8s ease-in-out infinite 1s;
  }
  @keyframes shine {
    60%,
    100% {
      transform: translateX(100%);
    }
  }
  .go:active {
    transform: scale(0.97);
  }
  .go :global(.arr) {
    transition: transform 260ms var(--spring);
  }
  .go.ready:hover :global(.arr) {
    transform: translateX(4px);
  }
  .spin {
    width: 18px;
    height: 18px;
    border-radius: 50%;
    border: 2px solid rgba(18, 16, 31, 0.2);
    border-top-color: #12101f;
    animation: spin 700ms linear infinite;
  }
  @keyframes spin {
    to {
      transform: rotate(1turn);
    }
  }
  .foot {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    margin-top: 18px;
  }
  .server-link {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-size: 11.5px;
    color: rgba(255, 255, 255, 0.3);
  }
  .server-link:hover {
    color: rgba(255, 255, 255, 0.6);
  }
  .server {
    display: flex;
    gap: 6px;
    width: 100%;
  }
  .server input {
    flex: 1;
    min-width: 0;
    height: 36px;
    padding: 0 12px;
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
    outline: none;
    color: #fff;
  }
  .server button {
    height: 36px;
    padding: 0 14px;
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.1);
    color: #fff;
  }
</style>
