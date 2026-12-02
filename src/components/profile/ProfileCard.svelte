<script>
  // A person's profile: banner (picture, GIF or video), picture, name, badges, status, bio and connections.
  import { mediaUrl } from '../../lib/account.svelte.js';
  import { LINK_NAMES } from '../../lib/brands.js';
  import Avatar from './Avatar.svelte';
  import Name from './Name.svelte';
  import Brand from './Brand.svelte';
  import { tip } from '../../lib/tooltip.js';
  import { BadgeCheck, ShieldCheck, Sparkle, Link2, ArrowUpRight } from '@lucide/svelte';

  let { user, width = 340, children = null, compact = false } = $props();

  const p = $derived(user?.profile ?? {});
  const banner = $derived(p.banner ? mediaUrl(p.banner) : '');
  const since = $derived(user?.created ? new Date(user.created).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) : '');
  const BADGES = {
    admin: { icon: ShieldCheck, label: 'Veil admin' },
    steam: { label: 'Verified Steam account', brand: 'steam' },
    connected: { icon: Link2, label: 'Three or more verified accounts' },
    early: { icon: Sparkle, label: 'Early member' },
  };
</script>

<article class="card" class:compact style:width="{width}px">
  <div class="banner">
    {#if banner && p.bannerVideo}
      <video src={banner} autoplay muted loop playsinline disablepictureinpicture></video>
    {:else if banner}
      <img src={banner} alt="" loading="lazy" />
    {/if}
  </div>
  <div class="head">
    <span class="av"><Avatar {user} size={compact ? 72 : 84} status ring="var(--surface)" /></span>
    {#if user?.badges?.length}
      <div class="badges">
        {#each user.badges as b (b)}
          {@const B = BADGES[b]}
          {#if B}
            <span class="badge" use:tip={B.label}>
              {#if B.brand}<Brand kind={B.brand} size={13} color={false} />{:else}<B.icon size={14} strokeWidth={1.9} />{/if}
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
        <span>@{user?.username}</span>
        {#if p.pronouns}<span class="dot">·</span><span>{p.pronouns}</span>{/if}
      </div>
    </div>
    {#if p.customStatus}<div class="custom">{p.customStatus}</div>{/if}
    {#if p.bio}
      <section>
        <h4>About</h4>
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
              <Brand kind={l.kind} size={15} color={false} />
              <span class="ln">{l.name}</span>
              {#if l.verified}<span class="ver" use:tip={`Verified ${LINK_NAMES[l.kind]} account`}><BadgeCheck size={13} strokeWidth={2} /></span>{/if}
              {#if l.url}<ArrowUpRight size={12} class="out" />{/if}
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
    position: relative;
    flex: none;
    max-width: 100%;
    overflow: hidden;
    border-radius: 22px;
    background: var(--surface);
    border: 1px solid var(--line);
  }
  .banner {
    position: relative;
    height: 116px;
    overflow: hidden;
    background:
      radial-gradient(120% 120% at 80% 0%, color-mix(in srgb, var(--text) 8%, transparent), transparent 60%),
      repeating-linear-gradient(135deg, color-mix(in srgb, var(--text) 3%, transparent) 0 1px, transparent 1px 12px),
      var(--surface2);
  }
  .compact .banner {
    height: 92px;
  }
  .banner img,
  .banner video {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .head {
    position: relative;
    z-index: 2;
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    padding: 0 16px;
    margin-top: -46px;
  }
  .av {
    display: block;
    padding: 5px;
    border-radius: 50%;
    background: var(--surface);
  }
  .badges {
    display: flex;
    gap: 2px;
    padding: 3px;
    margin-bottom: 6px;
    border-radius: 10px;
    background: var(--surface2);
    border: 1px solid var(--line);
  }
  .badge {
    display: grid;
    place-items: center;
    width: 24px;
    height: 24px;
    border-radius: 7px;
    color: var(--text);
  }
  .badge:hover {
    background: var(--hover);
  }
  .body {
    margin: 8px 12px 12px;
    padding: 14px;
    border-radius: 16px;
    background: var(--surface2);
    display: flex;
    flex-direction: column;
    gap: 14px;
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
    margin-top: -6px;
    font-size: 13px;
    color: var(--text);
  }
  section h4 {
    margin: 0 0 4px;
    font-size: 11px;
    font-weight: 650;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: var(--faint);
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
    border-radius: 10px;
    background: var(--surface);
    color: var(--text);
    text-decoration: none;
    font-size: 12.5px;
    transition:
      background var(--t-fast),
      transform var(--t) var(--spring);
  }
  a.link:hover {
    background: var(--raised);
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
    color: var(--text);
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
