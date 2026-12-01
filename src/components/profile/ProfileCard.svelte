<script>
  // A user's profile card: banner, picture, name, badges, status, bio and linked accounts, in their colours.
  import { mediaUrl } from '../../lib/account.svelte.js';
  import { LINK_NAMES } from '../../lib/brands.js';
  import Avatar from './Avatar.svelte';
  import Name from './Name.svelte';
  import Effect from './Effect.svelte';
  import Brand from './Brand.svelte';
  import { tip } from '../../lib/tooltip.js';
  import { BadgeCheck, ShieldCheck, Sparkle, Link2, ExternalLink } from '@lucide/svelte';

  let { user, width = 340, children = null, compact = false } = $props();

  const p = $derived(user?.profile ?? {});
  const themed = $derived(!!p.theme?.length);
  const colors = $derived(p.theme?.length ? p.theme : [p.accent || '#8b93ff', p.accent || '#c38bff']);
  const banner = $derived(p.banner ? `url("${mediaUrl(p.banner)}") center / cover` : p.bannerColor || '#2a2a33');
  const since = $derived(user?.created ? new Date(user.created).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) : '');
  const BADGES = {
    admin: { icon: ShieldCheck, label: 'Shroud admin' },
    steam: { label: 'Verified Steam account', brand: 'steam' },
    connected: { icon: Link2, label: 'Three or more verified accounts' },
    early: { icon: Sparkle, label: 'Early member' },
  };
</script>

<article class="card" class:themed class:compact style:width="{width}px" style:--c1={colors[0]} style:--c2={colors[1]}>
  <Effect effect={p.effect} {colors} />
  <div class="banner" style:background={banner}></div>
  <div class="head">
    <span class="av"><Avatar {user} size={compact ? 72 : 84} status ring={themed ? 'var(--card-bg)' : 'var(--surface)'} /></span>
    {#if user?.badges?.length}
      <div class="badges">
        {#each user.badges as b (b)}
          {@const B = BADGES[b]}
          {#if B}
            <span class="badge" use:tip={B.label}>
              {#if B.brand}<Brand kind={B.brand} size={13} color={false} />{:else}<B.icon size={14} strokeWidth={2} />{/if}
            </span>
          {/if}
        {/each}
      </div>
    {/if}
  </div>
  <div class="body">
    <div class="names">
      <Name {user} size={19} weight={700} />
      <div class="handle">
        <span>{user?.username}</span>
        {#if p.pronouns}<span class="dot">•</span><span>{p.pronouns}</span>{/if}
      </div>
    </div>
    {#if p.customStatus || p.emoji}
      <div class="custom">{#if p.emoji}<span class="em">{p.emoji}</span>{/if}{p.customStatus}</div>
    {/if}
    {#if p.bio}
      <section>
        <h4>About me</h4>
        <p class="bio">{p.bio}</p>
      </section>
    {/if}
    {#if since && !compact}
      <section>
        <h4>Member since</h4>
        <p>{since}</p>
      </section>
    {/if}
    {#if user?.links?.length}
      <section>
        <h4>Connections</h4>
        <div class="links">
          {#each user.links as l (l.kind)}
            <svelte:element this={l.url ? 'a' : 'span'} class="link" href={l.url || undefined} target="_blank" rel="noreferrer noopener">
              <Brand kind={l.kind} size={16} />
              <span class="ln">{l.name}</span>
              {#if l.verified}<span class="ver" use:tip={`Verified ${LINK_NAMES[l.kind]} account`}><BadgeCheck size={13} strokeWidth={2.2} /></span>{/if}
              {#if l.url}<ExternalLink size={11} class="out" />{/if}
            </svelte:element>
          {/each}
        </div>
      </section>
    {/if}
    {#if children}<div class="actions">{@render children()}</div>{/if}
  </div>
</article>

<style>
  .card {
    --card-bg: var(--surface);
    position: relative;
    flex: none;
    max-width: 100%;
    overflow: hidden;
    border-radius: 18px;
    background: var(--surface);
    border: 1px solid var(--line);
    box-shadow: 0 20px 50px -18px rgba(0, 0, 0, 0.55);
    isolation: isolate;
  }
  .card.themed {
    --card-bg: color-mix(in srgb, var(--c1) 55%, #0b0b10);
    background: linear-gradient(170deg, color-mix(in srgb, var(--c1) 60%, #0b0b10), color-mix(in srgb, var(--c2) 55%, #0b0b10));
    border-color: color-mix(in srgb, var(--c2) 35%, transparent);
  }
  .banner {
    height: 112px;
    transition: background var(--t-slow);
  }
  .compact .banner {
    height: 88px;
  }
  .head {
    position: relative;
    z-index: 2;
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    padding: 0 14px;
    margin-top: -46px;
  }
  .av {
    display: block;
    padding: 5px;
    border-radius: 50%;
    background: var(--card-bg);
  }
  .themed .av {
    background: transparent;
    backdrop-filter: blur(0);
  }
  .badges {
    display: flex;
    gap: 2px;
    padding: 3px;
    margin-bottom: 6px;
    border-radius: 9px;
    background: color-mix(in srgb, #000 30%, transparent);
  }
  .badge {
    display: grid;
    place-items: center;
    width: 24px;
    height: 24px;
    border-radius: 7px;
    color: #fff;
  }
  .badge:hover {
    background: rgba(255, 255, 255, 0.1);
  }
  .body {
    position: relative;
    z-index: 2;
    margin: 6px 12px 12px;
    padding: 12px;
    border-radius: 12px;
    background: color-mix(in srgb, var(--bg) 55%, transparent);
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .card:not(.themed) .body {
    background: var(--surface2);
  }
  .names {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }
  .handle {
    display: flex;
    gap: 6px;
    color: var(--muted);
    font-size: 12.5px;
  }
  .dot {
    color: var(--faint);
  }
  .custom {
    margin-top: -4px;
    font-size: 12.5px;
    color: var(--text);
    display: flex;
    gap: 6px;
    align-items: center;
  }
  .em {
    font-size: 15px;
  }
  section h4 {
    margin: 0 0 4px;
    font-size: 11px;
    font-weight: 650;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--muted);
  }
  section p {
    margin: 0;
    font-size: 13px;
  }
  .bio {
    white-space: pre-wrap;
    word-break: break-word;
  }
  .links {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6px;
  }
  .link {
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
    padding: 7px 9px;
    border-radius: 9px;
    background: color-mix(in srgb, var(--text) 6%, transparent);
    color: var(--text);
    text-decoration: none;
    font-size: 12.5px;
    transition:
      background var(--t-fast),
      transform var(--t) var(--spring);
  }
  a.link:hover {
    background: color-mix(in srgb, var(--text) 11%, transparent);
    transform: translateY(-1px);
  }
  .ln {
    min-width: 0;
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .ver {
    display: grid;
    color: #6bc5ff;
  }
  .link :global(.out) {
    color: var(--faint);
    flex: none;
  }
  .actions {
    display: flex;
    gap: 8px;
  }
</style>
