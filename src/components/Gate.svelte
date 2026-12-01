<script>
  // Signing in: everything in Shroud sits behind an account. New accounts need an access token from an admin.
  import { fly, fade, scale } from 'svelte/transition';
  import { cubicOut } from 'svelte/easing';
  import { account, login, signup, checkSession } from '../lib/account.svelte.js';
  import { settings } from '../lib/state.svelte.js';
  import { cleanRelay } from '../lib/engines.js';
  import Logo from './Logo.svelte';
  import { ArrowRight, Eye, EyeOff, KeyRound, Server, RotateCw } from '@lucide/svelte';

  let mode = $state('in');
  let username = $state('');
  let password = $state('');
  let display = $state('');
  let token = $state('');
  let showPw = $state(false);
  let busy = $state(false);
  let error = $state('');
  let card = $state();
  let showServer = $state(false);
  let server = $state(settings.wisp || '');

  $effect(() => {
    if (account.error) error = account.error;
  });

  async function submit(e) {
    e.preventDefault();
    if (busy) return;
    error = '';
    busy = true;
    try {
      if (mode === 'in') await login(username.trim(), password);
      else await signup(token.trim(), username.trim(), password, display.trim());
    } catch (err) {
      error = err.message;
      card?.animate([{ transform: 'none' }, { transform: 'translateX(-7px)' }, { transform: 'translateX(6px)' }, { transform: 'translateX(-4px)' }, { transform: 'translateX(2px)' }, { transform: 'none' }], { duration: 420, easing: 'ease-out' });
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
</script>

<div class="gate" transition:fade={{ duration: 320 }}>
  {#if account.status === 'checking'}
    <div class="checking" in:fade={{ duration: 200, delay: 250 }}>
      <span class="logo pulse"><Logo size={34} /></span>
    </div>
  {:else if account.status === 'offline'}
    <div class="card small" in:scale={{ start: 0.96, duration: 320, easing: cubicOut }}>
      <span class="logo"><Logo size={30} /></span>
      <h1>Can’t reach Shroud</h1>
      <p class="sub">{account.error || 'The Shroud server did not answer.'}</p>
      <button class="go" onclick={() => ((account.status = 'checking'), checkSession())}><RotateCw size={15} /> Try again</button>
    </div>
  {:else}
    <form class="card" bind:this={card} onsubmit={submit} in:fly={{ y: 18, duration: 520, easing: cubicOut }}>
      <span class="logo"><Logo size={30} /></span>
      <h1>{mode === 'in' ? 'Welcome back' : 'Create your account'}</h1>
      <p class="sub">{mode === 'in' ? 'Sign in to Shroud.' : 'You need an access token from an admin.'}</p>

      <div class="seg" role="tablist">
        <span class="thumb" class:right={mode === 'up'}></span>
        <button type="button" role="tab" aria-selected={mode === 'in'} class:on={mode === 'in'} onclick={() => ((mode = 'in'), (error = ''))}>Sign in</button>
        <button type="button" role="tab" aria-selected={mode === 'up'} class:on={mode === 'up'} onclick={() => ((mode = 'up'), (error = ''))}>Create account</button>
      </div>

      <div class="fields">
        {#if mode === 'up'}
          <label class="f" in:fly={{ y: -6, duration: 260 }}>
            <span>Access token</span>
            <div class="inp">
              <KeyRound size={15} />
              <input bind:value={token} autocomplete="off" spellcheck="false" placeholder="XXXX-XXXX-XXXX" />
            </div>
          </label>
        {/if}
        <label class="f">
          <span>Username</span>
          <div class="inp"><input bind:value={username} autocomplete="username" spellcheck="false" autocapitalize="off" /></div>
        </label>
        {#if mode === 'up'}
          <label class="f" in:fly={{ y: -6, duration: 260, delay: 40 }}>
            <span>Display name <em>optional</em></span>
            <div class="inp"><input bind:value={display} maxlength="32" /></div>
          </label>
        {/if}
        <label class="f">
          <span>Password</span>
          <div class="inp">
            <input bind:value={password} type={showPw ? 'text' : 'password'} autocomplete={mode === 'in' ? 'current-password' : 'new-password'} />
            <button type="button" class="eye" onclick={() => (showPw = !showPw)} aria-label={showPw ? 'Hide password' : 'Show password'}>
              {#if showPw}<EyeOff size={15} />{:else}<Eye size={15} />{/if}
            </button>
          </div>
        </label>
      </div>

      {#if error}
        <p class="err" transition:fly={{ y: -4, duration: 200 }}>{error}</p>
      {/if}

      <button class="go" type="submit" disabled={!ready || busy}>
        {#if busy}<span class="spin"></span>{:else}{mode === 'in' ? 'Sign in' : 'Create account'} <ArrowRight size={15} />{/if}
      </button>

      <button type="button" class="server-link" onclick={() => (showServer = !showServer)}><Server size={12} /> Server</button>
      {#if showServer}
        <div class="server" transition:fly={{ y: -4, duration: 200 }}>
          <input class="field" bind:value={server} placeholder="Built-in server" spellcheck="false" />
          <button type="button" class="btn" onclick={saveServer}>Save</button>
        </div>
      {/if}
    </form>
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
    background: color-mix(in srgb, var(--bg) 55%, transparent);
    backdrop-filter: blur(18px) saturate(1.2);
  }
  .checking {
    display: grid;
    place-items: center;
  }
  .logo {
    display: grid;
    place-items: center;
    width: 52px;
    height: 52px;
    margin: 0 auto 14px;
    border-radius: 16px;
    background: var(--surface2);
    border: 1px solid var(--line);
    color: var(--text);
  }
  .pulse {
    animation: pulse 1.4s var(--ease) infinite;
  }
  @keyframes pulse {
    50% {
      transform: scale(0.92);
      opacity: 0.6;
    }
  }
  .card {
    width: 360px;
    max-width: 100%;
    padding: 28px 26px 18px;
    border-radius: 22px;
    background: color-mix(in srgb, var(--surface) 88%, transparent);
    border: 1px solid var(--line);
    box-shadow:
      0 30px 80px -20px rgba(0, 0, 0, 0.6),
      0 0 0 1px rgba(255, 255, 255, 0.02) inset;
    text-align: center;
  }
  .card.small {
    padding-bottom: 24px;
  }
  h1 {
    margin: 0;
    font-size: 20px;
    font-weight: 650;
    letter-spacing: -0.01em;
  }
  .sub {
    margin: 5px 0 18px;
    color: var(--muted);
  }
  .seg {
    position: relative;
    display: grid;
    grid-template-columns: 1fr 1fr;
    padding: 3px;
    margin-bottom: 16px;
    border-radius: 12px;
    background: var(--surface2);
    border: 1px solid var(--line);
  }
  .seg button {
    position: relative;
    z-index: 1;
    height: 30px;
    border-radius: 9px;
    color: var(--muted);
    font-weight: 550;
    transition: color var(--t);
  }
  .seg button.on {
    color: var(--text);
  }
  .thumb {
    position: absolute;
    top: 3px;
    bottom: 3px;
    left: 3px;
    width: calc(50% - 3px);
    border-radius: 9px;
    background: var(--raised);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
    transition: transform 380ms var(--glide);
  }
  .thumb.right {
    transform: translateX(100%);
  }
  .fields {
    display: flex;
    flex-direction: column;
    gap: 11px;
    text-align: left;
  }
  .f > span {
    display: block;
    margin: 0 0 5px 2px;
    font-size: 12px;
    font-weight: 550;
    color: var(--muted);
  }
  .f em {
    font-style: normal;
    color: var(--faint);
    font-weight: 450;
  }
  .inp {
    display: flex;
    align-items: center;
    gap: 8px;
    height: 40px;
    padding: 0 12px;
    border-radius: 11px;
    background: var(--surface2);
    border: 1px solid var(--line);
    color: var(--faint);
    transition:
      border-color var(--t-fast),
      box-shadow var(--t-fast),
      background var(--t-fast);
  }
  .inp:focus-within {
    border-color: color-mix(in srgb, var(--text) 30%, transparent);
    box-shadow: 0 0 0 4px color-mix(in srgb, var(--text) 6%, transparent);
    background: var(--raised);
  }
  .inp input {
    flex: 1;
    min-width: 0;
    height: 100%;
    background: none;
    border: 0;
    outline: none;
    color: var(--text);
    font-size: 14px;
  }
  .inp input::placeholder {
    color: var(--faint);
    letter-spacing: 0.04em;
  }
  .eye {
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    border-radius: 7px;
    color: var(--faint);
  }
  .eye:hover {
    color: var(--text);
    background: var(--hover);
  }
  .err {
    margin: 12px 0 0;
    padding: 8px 10px;
    border-radius: 10px;
    background: color-mix(in srgb, #ff6b6b 12%, transparent);
    color: #ff9d9d;
    font-size: 12.5px;
  }
  .go {
    width: 100%;
    height: 42px;
    margin-top: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    border-radius: 12px;
    background: var(--text);
    color: var(--bg);
    font-weight: 600;
    font-size: 14px;
    transition:
      opacity var(--t),
      transform var(--t) var(--spring),
      filter var(--t-fast);
  }
  .go:hover:not(:disabled) {
    filter: brightness(0.92);
  }
  .go:active:not(:disabled) {
    transform: scale(0.97);
  }
  .go:disabled {
    opacity: 0.4;
    cursor: default;
  }
  .spin {
    width: 16px;
    height: 16px;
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
  .server-link {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    margin-top: 14px;
    font-size: 11.5px;
    color: var(--faint);
  }
  .server-link:hover {
    color: var(--muted);
  }
  .server {
    display: flex;
    gap: 6px;
    margin-top: 8px;
  }
  .server .field {
    flex: 1;
    min-width: 0;
  }
</style>
