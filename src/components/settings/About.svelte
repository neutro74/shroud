<script>
  // About Veil: what it is, where it lives (GitHub, and Discord once there's an invite), and what it's built on.
  import Logo from '../Logo.svelte';
  import Group from '../ui/Group.svelte';
  import Row from '../ui/Row.svelte';
  import Brand from '../profile/Brand.svelte';
  import { account } from '../../lib/account.svelte.js';
  import { newTab } from '../../lib/tabs.svelte.js';
  import { openOutside, opensOutside } from '../../lib/url.js';
  import { go } from '../../lib/shards.js';
  import { toast } from '../../lib/state.svelte.js';
  import { ArrowUpRight, Link, Copy } from '@lucide/svelte';

  const GITHUB = 'https://github.com/neutro74/veil';
  // Always opens the newest version.
  const LINK = 'https://cdn.staticdelivr.com/gh/neutro74/veil/go/index.html';
  const copy = () => navigator.clipboard.writeText(LINK).then(() => toast('Link copied', { icon: 'check' }));
  const discord = $derived(account.links?.discord || null);
  // Discord and GitHub open in the browser itself; anything else as a Veil tab.
  const open = (url) => (opensOutside(url) ? openOutside(url) : (newTab(url), go('browse')));
</script>

<Group>
  <Row label="Veil" desc="A private browser and desktop that lives in a tab.">
    <span class="logo"><Logo size={26} /></span>
  </Row>
</Group>

<Group title="Links">
  <Row label="Veil link" desc="Always opens the newest version. Bookmark it, or share it.">
    <button class="link" onclick={copy}><Link size={15} /> Copy link <Copy size={13} /></button>
  </Row>
  <Row label="GitHub" desc="The code, how it works, and how to run your own.">
    <button class="link" onclick={() => open(GITHUB)}><Brand kind="github" size={15} color={false} /> neutro74/veil <ArrowUpRight size={13} /></button>
  </Row>
  <Row label="Discord" desc={discord ? 'Talk to other people using Veil, and hear about updates first.' : 'A community server is on the way.'}>
    {#if discord}
      <button class="link join" onclick={() => open(discord)}><Brand kind="discord" size={15} color={false} /> Join <ArrowUpRight size={13} /></button>
    {:else}
      <span class="soon"><Brand kind="discord" size={15} color={false} /> Coming soon</span>
    {/if}
  </Row>
</Group>

<Group title="Built on">
  <Row label="Thanks to" stack>
    <ul>
      <li><b>Scramjet</b> and its controller, Mercury Workshop (AGPL-3.0)</li>
      <li><b>Ultraviolet</b>, Titanium Network (MIT)</li>
      <li><b>libcurl.js</b>, <b>Epoxy</b>, <b>bare-mux</b>, <b>wisp-js</b>, Mercury Workshop</li>
      <li><b>Chrome DevTools</b> frontend (BSD-3-Clause) via <b>Chii</b> and <b>chobitsu</b> (MIT)</li>
      <li><b>youtubei.js</b> for YouTube and Music</li>
      <li><b>Svelte</b>, <b>Lucide</b> icons and the <b>Geist</b> typeface</li>
    </ul>
  </Row>
</Group>

<style>
  .logo {
    color: var(--text);
  }
  .link,
  .soon {
    display: flex;
    align-items: center;
    gap: 7px;
    height: 32px;
    padding: 0 12px;
    border-radius: 99px;
    font-size: 13px;
    font-weight: 600;
    white-space: nowrap;
  }
  .link {
    background: color-mix(in srgb, var(--text) 7%, transparent);
    color: var(--text);
    transition:
      background var(--t-fast),
      transform 200ms var(--spring);
  }
  .link:hover {
    background: color-mix(in srgb, var(--text) 12%, transparent);
  }
  .link:active {
    transform: scale(0.96);
  }
  .link.join {
    background: var(--text);
    color: var(--bg);
  }
  .soon {
    color: var(--faint);
    background: color-mix(in srgb, var(--text) 4%, transparent);
  }
  ul {
    margin: 0;
    padding-left: 16px;
    color: var(--muted);
    font-size: 12px;
    line-height: 1.8;
  }
  b {
    color: var(--text);
    font-weight: 550;
  }
</style>
