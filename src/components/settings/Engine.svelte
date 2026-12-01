<script>
  import { settings, ui, toast } from '../../lib/state.svelte.js';
  import { ENGINES, TRANSPORTS, switchEngine, setTransport, wispUrl, clearSiteData, clearPageCache, cleanRelay, probeWebSocket, activeTransport } from '../../lib/engines.js';
  import Switch from '../ui/Switch.svelte';
  import Group from '../ui/Group.svelte';
  import Row from '../ui/Row.svelte';
  import Segmented from '../ui/Segmented.svelte';
  import { Activity, Eraser, Check } from '@lucide/svelte';

  let ping = $state(null);
  let relayError = $state('');
  let testing = $state(false);

  // Checks both ways of reaching the relay: the WebSocket the fast transports use, and plain HTTPS.
  async function test() {
    testing = true;
    ping = null;
    const timed = async (fn) => {
      const t0 = performance.now();
      const ok = await fn();
      return ok ? `${Math.round(performance.now() - t0)} ms` : null;
    };
    const http = new URL('h', wispUrl().replace(/^ws/, 'http'));
    const [ws, plain] = await Promise.all([
      timed(() => probeWebSocket(6000)),
      timed(() =>
        fetch(http, { credentials: 'omit', cache: 'no-store', signal: AbortSignal.timeout(6000) })
          .then((r) => r.status === 204)
          .catch(() => false),
      ),
    ]);
    if (ws && plain) ping = `Relay answered: WebSocket in ${ws}, HTTPS in ${plain}`;
    else if (plain) ping = `This network blocks the WebSocket; HTTPS works (${plain}). Use Auto or HTTPS.`;
    else if (ws) ping = `Relay answered in ${ws}`;
    else ping = 'The relay did not answer. Check the address and key, or this network may block it.';
    testing = false;
  }

  async function changeTransport(v) {
    settings.transport = v;
    try {
      await setTransport();
      const used = await activeTransport();
      toast(v === 'auto' ? `Transport: Auto (${TRANSPORTS[used].name})` : `Transport: ${TRANSPORTS[v].name}`, { icon: 'engine' });
    } catch (e) {
      toast(`Transport failed: ${e.message}`, { icon: 'alert' });
    }
  }

  const status = $derived(ui.engineStatus === 'ready' ? 'Running' : ui.engineStatus === 'starting' ? 'Starting' : ui.engineStatus === 'error' ? 'Error' : 'Idle');
</script>

<Group title="Proxy engine">
  <Row label="Engine" desc="Open tabs reload in the new engine. Each keeps its own cookies and sign-ins." stack>
    <div class="engines">
      {#each Object.values(ENGINES) as e (e.id)}
        <button class="engine" class:on={settings.engine === e.id} onclick={() => switchEngine(e.id)}>
          <span class="top">
            <span class="name">{e.name}</span>
            {#if settings.engine === e.id}<span class="state {ui.engineStatus}">{status}</span>{/if}
            <span class="check"><Check size={12} strokeWidth={2.8} /></span>
          </span>
          <span class="blurb">{e.blurb}</span>
        </button>
      {/each}
    </div>
    {#if ui.engineStatus === 'error'}<p class="err">{ui.engineError}</p>{/if}
  </Row>
</Group>

<Group title="Connection">
  <Row label="Transport" desc="How pages reach the relay. Auto uses HTTPS when a network blocks WebSockets." stack>
    <Segmented value={settings.transport} options={[{ value: 'auto', label: 'Auto' }, ...Object.entries(TRANSPORTS).map(([value, t]) => ({ value, label: t.name }))]} onchange={changeTransport} />
  </Row>
  <Row label="Relay" desc="The Wisp server traffic goes through. Empty uses the built-in one." stack>
    <input
      class="field mono"
      value={settings.wisp}
      placeholder="Built-in relay"
      onchange={(e) => {
        const raw = e.currentTarget.value.trim();
        const clean = cleanRelay(raw);
        relayError = raw && !clean ? 'Not a relay address, so the built-in relay is used.' : '';
        settings.wisp = clean;
        e.currentTarget.value = clean;
        setTransport();
      }}
      spellcheck="false"
      autocomplete="off"
    />
    {#if relayError}<p class="err">{relayError}</p>{/if}
  </Row>
  <Row label="Relay key" desc="Only if the relay asks for one." stack>
    <input
      class="field mono"
      value={settings.wispKey}
      maxlength="128"
      onchange={(e) => {
        // Pasted text often carries spaces or a whole line around the key; keep only the key itself.
        settings.wispKey = e.currentTarget.value.trim().split(/\s+/)[0] ?? '';
        e.currentTarget.value = settings.wispKey;
        setTransport();
      }}
      placeholder="None"
      spellcheck="false"
      autocomplete="off"
    />
  </Row>
  <Row label="Check connection" desc={ping ?? 'Opens a test connection to the relay.'}>
    <button class="btn" onclick={test} disabled={testing}><Activity size={14} strokeWidth={1.9} />{testing ? 'Testing' : 'Test'}</button>
  </Row>
</Group>

<Group title="Speed">
  <Row label="Cache pages" desc="Keeps sites' scripts, styles and images, as a browser does, so pages you revisit load faster.">
    <Switch bind:checked={settings.pageCache} onchange={() => setTransport()} />
  </Row>
  <Row label="Clear cache" desc="Frees the space; pages fetch everything again.">
    <button class="btn" onclick={async () => { await clearPageCache(); toast('Cache cleared', { icon: 'trash' }); }}><Eraser size={14} /> Clear</button>
  </Row>
</Group>

<Group title="Site data">
  <Row label="Clear cookies" desc="Signs you out of every site, in both engines.">
    <button class="btn danger" onclick={async () => { await clearSiteData(); toast('Cookies cleared', { icon: 'trash' }); }}><Eraser size={14} /> Clear</button>
  </Row>
</Group>

<style>
  .engines {
    display: grid;
    gap: 8px;
  }
  .engine {
    display: grid;
    gap: 3px;
    padding: 11px 12px;
    border-radius: 10px;
    text-align: left;
    box-shadow: 0 0 0 1px var(--line) inset;
    transition:
      background var(--t-fast),
      box-shadow var(--t),
      transform var(--t) var(--spring);
  }
  .engine:hover {
    background: var(--hover);
  }
  .engine:active {
    transform: scale(0.99);
  }
  .engine.on {
    background: var(--hover);
    box-shadow: 0 0 0 1.5px color-mix(in srgb, var(--accent) 70%, transparent) inset;
  }
  .top {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .name {
    font-weight: 600;
    font-size: 13px;
  }
  .state {
    font-size: 10.5px;
    padding: 1px 7px;
    border-radius: 8px;
    background: var(--hover);
    color: var(--muted);
  }
  .state.ready {
    color: #45c07f;
    background: rgba(69, 192, 127, 0.12);
  }
  .state.error {
    color: #ef6b6b;
    background: rgba(239, 107, 107, 0.12);
  }
  .check {
    margin-left: auto;
    width: 18px;
    height: 18px;
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: var(--accent);
    color: var(--onAccent);
    opacity: 0;
    transform: scale(0.5);
    transition:
      opacity var(--t),
      transform var(--t) var(--spring);
  }
  .on .check {
    opacity: 1;
    transform: none;
  }
  .blurb {
    color: var(--muted);
    font-size: 11.8px;
  }
  .err {
    margin: 8px 0 0;
    color: #ef6b6b;
    font-size: 12px;
  }
  .mono {
    width: 100%;
    font-family: var(--mono);
    font-size: 12px;
  }
</style>
