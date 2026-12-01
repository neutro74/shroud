<script>
  // shroud://html: build a web page with HTML, CSS and JavaScript and watch it update as you type. The
  // preview is a sandboxed frame with no access to Shroud; its console shows below it.
  import { fly, fade, slide, scale } from 'svelte/transition';
  import { flip } from 'svelte/animate';
  import { cubicOut } from 'svelte/easing';
  import { syncedDoc } from '../../lib/account.svelte.js';
  import { toast } from '../../lib/state.svelte.js';
  import { tip } from '../../lib/tooltip.js';
  import Editor from '../ui/Editor.svelte';
  import { Plus, Trash2, Pencil, RotateCw, ExternalLink, Download, Columns2, Rows2, Maximize2, Minimize2, Terminal as TermIcon, X, PanelLeftClose, PanelLeft, ChevronDown } from '@lucide/svelte';

  // Starters in Shroud's own look: dark surfaces, soft text, rounded cards, gentle motion.
  const BASE_CSS = `:root {
  --bg: #0c0d12;
  --surface: #15161e;
  --raised: #1c1d27;
  --line: rgba(225, 228, 255, 0.08);
  --text: #e9e9f1;
  --muted: #9c9eb0;
  --faint: #62647a;
  --radius: 16px;
  color-scheme: dark;
}
* { box-sizing: border-box; }
body {
  margin: 0;
  min-height: 100vh;
  background: var(--bg);
  color: var(--text);
  font: 15px/1.5 ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
  -webkit-font-smoothing: antialiased;
}
`;
  const TEMPLATES = {
    blank: {
      name: 'Blank',
      html: '<main class="card">\n  <h1>Hello</h1>\n  <p>Edit the HTML, CSS and JS tabs. The preview updates as you type.</p>\n</main>\n',
      css: BASE_CSS + `body {
  display: grid;
  place-items: center;
  padding: 24px;
}
.card {
  max-width: 420px;
  padding: 28px;
  border-radius: var(--radius);
  background: var(--surface);
  border: 1px solid var(--line);
  animation: rise 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
}
h1 { margin: 0 0 6px; font-size: 22px; letter-spacing: -0.01em; }
p { margin: 0; color: var(--muted); }
@keyframes rise { from { opacity: 0; transform: translateY(10px); } }
`,
      js: '',
    },
    landing: {
      name: 'Landing page',
      html: `<main>
  <div class="mark">
    <svg viewBox="0 0 24 24" width="30" height="30"><path d="M12 2a8 8 0 0 0-8 8v12l3-3 2.5 2.5L12 19l2.5 2.5L17 19l3 3V10a8 8 0 0 0-8-8z" fill="currentColor"/></svg>
  </div>
  <h1>Something quiet,<br><span>made well.</span></h1>
  <p>A short line about what this is and why it's worth a look.</p>
  <div class="actions">
    <button id="go" class="primary">Get started</button>
    <button class="ghost">Learn more</button>
  </div>
  <div class="cards">
    <div class="card"><b>Fast</b><span>Opens in a blink.</span></div>
    <div class="card"><b>Private</b><span>Nothing leaves your device.</span></div>
    <div class="card"><b>Simple</b><span>One thing, done right.</span></div>
  </div>
</main>
`,
      css: BASE_CSS + `body {
  display: grid;
  place-items: center;
  padding: 48px 24px;
  background:
    radial-gradient(600px 400px at 30% 10%, rgba(140, 130, 255, 0.12), transparent 70%),
    radial-gradient(500px 400px at 80% 90%, rgba(255, 150, 220, 0.08), transparent 70%),
    var(--bg);
}
main { max-width: 640px; text-align: center; }
.mark {
  display: grid;
  place-items: center;
  width: 60px;
  height: 60px;
  margin: 0 auto 22px;
  border-radius: 18px;
  background: var(--surface);
  border: 1px solid var(--line);
  color: var(--text);
  animation: float 5s ease-in-out infinite;
}
h1 { margin: 0; font-size: clamp(32px, 6vw, 52px); line-height: 1.08; letter-spacing: -0.03em; }
h1 span { color: var(--muted); }
p { margin: 14px auto 26px; max-width: 420px; color: var(--muted); }
.actions { display: flex; gap: 10px; justify-content: center; }
button {
  height: 42px;
  padding: 0 20px;
  border-radius: 12px;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.25s cubic-bezier(0.34, 1.4, 0.5, 1), background 0.2s;
}
button:active { transform: scale(0.96); }
.primary { border: 0; background: var(--text); color: var(--bg); }
.ghost { border: 1px solid var(--line); background: var(--surface); color: var(--text); }
.ghost:hover { background: var(--raised); }
.cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-top: 44px; }
.card {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 16px;
  border-radius: var(--radius);
  background: var(--surface);
  border: 1px solid var(--line);
  text-align: left;
  animation: rise 0.7s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.card:nth-child(2) { animation-delay: 0.08s; }
.card:nth-child(3) { animation-delay: 0.16s; }
.card span { color: var(--muted); font-size: 13px; }
@keyframes rise { from { opacity: 0; transform: translateY(12px); } }
@keyframes float { 50% { transform: translateY(-5px); } }
`,
      js: `document.getElementById("go").addEventListener("click", () => {
  console.log("Get started clicked");
  document.querySelector("h1 span").textContent = "let's go.";
});
`,
    },
    canvas: {
      name: 'Canvas animation',
      html: '<canvas id="c"></canvas>\n<p class="hint">Move the pointer around</p>\n',
      css: BASE_CSS + `html, body { height: 100%; overflow: hidden; }
canvas { display: block; width: 100%; height: 100%; }
.hint {
  position: fixed;
  left: 50%;
  bottom: 20px;
  translate: -50% 0;
  margin: 0;
  padding: 6px 12px;
  border-radius: 999px;
  background: var(--surface);
  border: 1px solid var(--line);
  color: var(--muted);
  font-size: 12px;
}
`,
      js: `const c = document.getElementById("c");
const x = c.getContext("2d");
const pointer = { x: innerWidth / 2, y: innerHeight / 2 };
addEventListener("pointermove", (e) => Object.assign(pointer, { x: e.clientX, y: e.clientY }));
const dots = Array.from({ length: 140 }, () => ({ x: Math.random(), y: Math.random(), z: Math.random() }));

function frame() {
  c.width = innerWidth * devicePixelRatio;
  c.height = innerHeight * devicePixelRatio;
  x.scale(devicePixelRatio, devicePixelRatio);
  for (const d of dots) {
    const px = d.x * innerWidth + (pointer.x - innerWidth / 2) * d.z * 0.06;
    const py = d.y * innerHeight + (pointer.y - innerHeight / 2) * d.z * 0.06;
    x.fillStyle = \`rgba(233, 233, 241, \${0.15 + d.z * 0.6})\`;
    x.beginPath();
    x.arc(px, py, 0.6 + d.z * 1.6, 0, Math.PI * 2);
    x.fill();
    d.y -= 0.0004 * (0.3 + d.z);
    if (d.y < 0) d.y = 1;
  }
  requestAnimationFrame(frame);
}
frame();
`,
    },
  };
  const make = (t = 'blank', n = 1) => ({ id: crypto.randomUUID().slice(0, 8), name: n > 1 ? `Project ${n}` : TEMPLATES[t].name === 'Blank' ? 'My page' : TEMPLATES[t].name, html: TEMPLATES[t].html, css: TEMPLATES[t].css, js: TEMPLATES[t].js, updated: Date.now() });

  const doc = syncedDoc('html', { projects: [make('landing')], current: null });
  const projects = $derived(doc.data.projects);
  const p = $derived(projects.find((x) => x.id === doc.data.current) ?? projects[0]);

  let tab = $state('html');
  let layout = $state(localStorage.getItem('shroud:html-layout') || 'side');
  let full = $state(false);
  let auto = $state(true);
  let side = $state(false);
  let consoleOpen = $state(false);
  let logs = $state([]);
  let picking = $state(false);
  let renaming = $state(null);
  let srcdoc = $state('');
  let frameKey = $state(0);
  $effect(() => localStorage.setItem('shroud:html-layout', layout));

  // Caught console calls and errors come back from the frame by postMessage.
  const PROBE = `<script>(function(){var send=function(l,a){try{parent.postMessage({__shroudHtml:1,l:l,a:[].map.call(a,function(v){try{return typeof v==='object'?JSON.stringify(v,null,1):String(v)}catch(e){return String(v)}})},'*')}catch(e){}};['log','info','warn','error','debug'].forEach(function(k){var o=console[k];console[k]=function(){send(k,arguments);o.apply(console,arguments)}});addEventListener('error',function(e){send('error',[e.message+(e.lineno?' (line '+e.lineno+')':'')])});addEventListener('unhandledrejection',function(e){send('error',['Unhandled promise: '+(e.reason&&e.reason.message||e.reason)])})})()<\/script>`;
  // Errors report lines in the whole page; this many lines come before the JS tab's first line.
  let jsOffset = 0;
  const build = (x) => {
    const before = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${PROBE}<style>${x.css}</style></head><body>${x.html}<script>`;
    jsOffset = before.split('\n').length - 1;
    return before + `${x.js.replace(/<\/script/gi, '<\\/script')}<\/script></body></html>`;
  };

  $effect(() => {
    if (!p) return;
    const html = build(p);
    if (!auto && srcdoc) return;
    const t = setTimeout(() => {
      logs = [];
      srcdoc = html;
    }, 350);
    return () => clearTimeout(t);
  });
  function rerun() {
    logs = [];
    srcdoc = build(p);
    frameKey++;
  }

  $effect(() => {
    const on = (e) => {
      if (!e.data?.__shroudHtml) return;
      logs.push({ l: e.data.l, t: e.data.a.join(' ').replace(/\(line (\d+)\)$/, (_, n) => (n - jsOffset > 0 ? `(JS line ${n - jsOffset})` : `(line ${n})`)) });
      if (logs.length > 500) logs.splice(0, logs.length - 500);
      if (e.data.l === 'error') consoleOpen = true;
    };
    addEventListener('message', on);
    return () => removeEventListener('message', on);
  });

  function add(t) {
    picking = false;
    const x = make(t, projects.length + 1);
    x.name = TEMPLATES[t].name === 'Blank' ? `Project ${projects.length + 1}` : TEMPLATES[t].name;
    doc.data.projects = [...projects, x];
    doc.data.current = x.id;
  }
  function remove(x) {
    if (projects.length === 1) return toast('Keep at least one project');
    doc.data.projects = projects.filter((y) => y.id !== x.id);
    if (doc.data.current === x.id) doc.data.current = doc.data.projects[0].id;
  }
  function finishRename() {
    const r = renaming;
    renaming = null;
    const x = projects.find((y) => y.id === r?.id);
    if (x && r.name.trim()) x.name = r.name.trim();
  }
  const setField = (k) => (v) => {
    if (p && p[k] !== v) {
      p[k] = v;
      p.updated = Date.now();
    }
  };
  const fileName = () => (p.name.replace(/[^\w-]+/g, '-').toLowerCase() || 'page') + '.html';
  function download() {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([build(p).replace(PROBE, '')], { type: 'text/html' }));
    a.download = fileName();
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  function openWindow() {
    const url = URL.createObjectURL(new Blob([build(p).replace(PROBE, '')], { type: 'text/html' }));
    window.open(url, '_blank', 'noopener');
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
  }
  const errors = $derived(logs.filter((l) => l.l === 'error').length);
</script>

<svelte:window onpointerdown={(e) => picking && !e.target.closest?.('.pick, .addb') && (picking = false)} onkeydown={(e) => e.key === 'Escape' && full && (full = false)} />

<div class="hp">
  {#if side}
    <aside class="projects" transition:fly={{ x: -20, duration: 260, easing: cubicOut }}>
      <div class="ph">
        <span>Projects</span>
        <span class="addw">
          <button class="icon-btn addb" use:tip={'New project'} onclick={() => (picking = !picking)}><Plus size={16} /></button>
          {#if picking}
            <div class="pick" transition:fly={{ y: -4, duration: 160 }}>
              {#each Object.entries(TEMPLATES) as [k, t] (k)}<button onclick={() => add(k)}>{t.name}</button>{/each}
            </div>
          {/if}
        </span>
        <button class="icon-btn" use:tip={'Hide projects'} onclick={() => (side = false)}><PanelLeftClose size={15} /></button>
      </div>
      <div class="pl">
        {#each projects as x (x.id)}
          <div class="pr" class:on={x.id === p?.id} animate:flip={{ duration: 220 }} transition:slide={{ duration: 180 }}>
            {#if renaming?.id === x.id}
              <!-- svelte-ignore a11y_autofocus -->
              <input class="ren" bind:value={renaming.name} autofocus onblur={finishRename} onkeydown={(e) => (e.key === 'Enter' ? finishRename() : e.key === 'Escape' && (renaming = null))} />
            {:else}
              <button class="pn" onclick={() => (doc.data.current = x.id)} ondblclick={() => (renaming = { id: x.id, name: x.name })}>{x.name}</button>
              <span class="pa">
                <button use:tip={'Rename'} onclick={() => (renaming = { id: x.id, name: x.name })}><Pencil size={12} /></button>
                <button use:tip={'Delete'} onclick={() => remove(x)}><Trash2 size={12} /></button>
              </span>
            {/if}
          </div>
        {/each}
      </div>
    </aside>
  {/if}

  <section class="work">
    <header class="bar">
      {#if !side}<button class="icon-btn" use:tip={'Projects'} onclick={() => (side = true)}><PanelLeft size={15} /></button>{/if}
      <span class="pname">{p?.name}</span>
      <span class="grow"></span>
      <label class="auto"><input type="checkbox" bind:checked={auto} /> Live</label>
      <button class="icon-btn" use:tip={'Run again'} onclick={rerun}><RotateCw size={15} /></button>
      <span class="sep"></span>
      <button class="icon-btn" class:on={layout === 'side'} use:tip={'Side by side'} onclick={() => (layout = 'side')}><Columns2 size={15} /></button>
      <button class="icon-btn" class:on={layout === 'stack'} use:tip={'Stacked'} onclick={() => (layout = 'stack')}><Rows2 size={15} /></button>
      <span class="sep"></span>
      <button class="icon-btn" use:tip={'Open in a new window'} onclick={openWindow}><ExternalLink size={15} /></button>
      <button class="icon-btn" use:tip={'Download'} onclick={download}><Download size={15} /></button>
    </header>

    <div class="panes" class:stack={layout === 'stack'}>
      <div class="edpane">
        <div class="tabs">
          {#each [['html', 'HTML', '#ff7a59'], ['css', 'CSS', '#6bb3ff'], ['js', 'JS', '#f0db4f']] as [k, label, c] (k)}
            <button class:on={tab === k} onclick={() => (tab = k)}><i style:background={c}></i>{label}</button>
          {/each}
        </div>
        <div class="edbox">
          {#if p}
            {#key p.id + tab}
              <Editor lang={tab} bind:value={() => p[tab], setField(tab)} onrun={rerun} />
            {/key}
          {/if}
        </div>
      </div>
      <div class="viewpane" class:full>
        <div class="vh">
          <span class="dots"><i></i><i></i><i></i></span>
          <span class="vt">Preview</span>
          <button class="icon-btn" use:tip={full ? 'Exit full screen' : 'Full screen'} onclick={() => (full = !full)}>{#if full}<Minimize2 size={14} />{:else}<Maximize2 size={14} />{/if}</button>
        </div>
        {#key frameKey}
          <iframe title="Preview" {srcdoc} sandbox="allow-scripts allow-modals allow-forms allow-popups allow-pointer-lock" in:fade={{ duration: 200 }}></iframe>
        {/key}
        <div class="console" class:open={consoleOpen}>
          <button class="ch" onclick={() => (consoleOpen = !consoleOpen)}>
            <TermIcon size={13} /> Console
            {#if logs.length}<em class:bad={errors}>{errors ? `${errors} error${errors > 1 ? 's' : ''}` : logs.length}</em>{/if}
            <ChevronDown size={13} class={consoleOpen ? 'cv' : 'cv up'} />
          </button>
          {#if consoleOpen}
            <div class="cl" transition:slide={{ duration: 200 }}>
              {#each logs as l, i (i)}
                <div class="ll {l.l}">{l.t}</div>
              {:else}
                <div class="ll empty">Nothing logged.</div>
              {/each}
            </div>
          {/if}
        </div>
      </div>
    </div>
  </section>
</div>

<style>
  .hp {
    position: absolute;
    inset: 0;
    display: flex;
    background: var(--bg);
  }
  .projects {
    width: 210px;
    flex: none;
    display: flex;
    flex-direction: column;
    background: var(--chrome-solid);
    border-right: 1px solid var(--line);
  }
  .ph {
    display: flex;
    align-items: center;
    gap: 2px;
    height: 48px;
    padding: 0 8px 0 14px;
    font-weight: 650;
  }
  .ph > span:first-child {
    flex: 1;
  }
  .addw {
    position: relative;
  }
  .pick {
    position: absolute;
    top: 34px;
    right: 0;
    z-index: 20;
    width: 170px;
    padding: 5px;
    border-radius: 12px;
    background: var(--surface);
    border: 1px solid var(--line);
    box-shadow: 0 14px 30px -10px rgba(0, 0, 0, 0.5);
  }
  .pick button {
    display: block;
    width: 100%;
    padding: 7px 9px;
    border-radius: 8px;
    text-align: left;
  }
  .pick button:hover {
    background: var(--hover);
  }
  .pl {
    flex: 1;
    overflow-y: auto;
    padding: 0 8px 8px;
  }
  .pr {
    position: relative;
    display: flex;
    align-items: center;
    border-radius: 9px;
  }
  .pr:hover {
    background: var(--hover);
  }
  .pr.on {
    background: color-mix(in srgb, var(--text) 9%, transparent);
  }
  .pn {
    flex: 1;
    min-width: 0;
    height: 32px;
    padding: 0 10px;
    text-align: left;
    color: var(--muted);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .pr.on .pn {
    color: var(--text);
  }
  .pa {
    position: absolute;
    right: 4px;
    display: flex;
    gap: 1px;
    opacity: 0;
  }
  .pr:hover .pa {
    opacity: 1;
  }
  .pa button {
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    border-radius: 6px;
    background: var(--surface2);
    color: var(--muted);
  }
  .ren {
    flex: 1;
    height: 30px;
    padding: 0 8px;
    border-radius: 8px;
    background: var(--surface2);
    border: 1px solid var(--line);
    outline: none;
  }
  .work {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
  }
  .bar {
    display: flex;
    align-items: center;
    gap: 4px;
    height: 48px;
    flex: none;
    padding: 0 10px 0 14px;
    border-bottom: 1px solid var(--line);
  }
  .pname {
    font-weight: 600;
    margin-left: 4px;
  }
  .grow {
    flex: 1;
  }
  .sep {
    width: 1px;
    height: 18px;
    margin: 0 4px;
    background: var(--line);
  }
  .auto {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-right: 6px;
    font-size: 12.5px;
    color: var(--muted);
  }
  .auto input {
    accent-color: var(--text);
  }
  .panes {
    flex: 1;
    min-height: 0;
    display: flex;
  }
  .panes.stack {
    flex-direction: column;
  }
  .edpane,
  .viewpane {
    flex: 1;
    min-width: 0;
    min-height: 0;
    display: flex;
    flex-direction: column;
  }
  .edpane {
    border-right: 1px solid var(--line);
  }
  .stack .edpane {
    border-right: 0;
    border-bottom: 1px solid var(--line);
  }
  .tabs {
    display: flex;
    gap: 2px;
    padding: 6px 8px 0;
    flex: none;
  }
  .tabs button {
    display: flex;
    align-items: center;
    gap: 7px;
    height: 32px;
    padding: 0 14px;
    border-radius: 9px 9px 0 0;
    color: var(--muted);
    font-family: var(--mono);
    font-size: 12px;
    font-weight: 600;
    transition: background var(--t-fast), color var(--t-fast);
  }
  .tabs button.on {
    background: var(--surface);
    color: var(--text);
  }
  .tabs i {
    width: 7px;
    height: 7px;
    border-radius: 50%;
  }
  .edbox {
    flex: 1;
    min-height: 0;
    background: var(--surface);
  }
  .viewpane {
    position: relative;
    background: var(--surface);
  }
  .viewpane.full {
    position: absolute;
    inset: 0;
    z-index: 50;
    animation: grow 300ms var(--ease);
  }
  @keyframes grow {
    from {
      transform: scale(0.96);
      opacity: 0;
    }
  }
  .vh {
    display: flex;
    align-items: center;
    gap: 10px;
    height: 38px;
    flex: none;
    padding: 0 8px 0 12px;
    border-bottom: 1px solid var(--line);
  }
  .dots {
    display: flex;
    gap: 5px;
  }
  .dots i {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: var(--raised);
  }
  .vt {
    flex: 1;
    font-size: 12px;
    color: var(--muted);
  }
  iframe {
    flex: 1;
    min-height: 0;
    width: 100%;
    border: 0;
    background: #fff;
  }
  .console {
    flex: none;
    border-top: 1px solid var(--line);
    background: var(--bg);
  }
  .ch {
    display: flex;
    align-items: center;
    gap: 7px;
    width: 100%;
    height: 32px;
    padding: 0 12px;
    font-size: 12px;
    color: var(--muted);
  }
  .ch em {
    font-style: normal;
    font-size: 11px;
    padding: 1px 7px;
    border-radius: 99px;
    background: var(--surface2);
  }
  .ch em.bad {
    background: color-mix(in srgb, #ff6b6b 22%, transparent);
    color: #ffb1b7;
  }
  .ch :global(.cv) {
    margin-left: auto;
    transition: transform var(--t) var(--spring);
  }
  .ch :global(.cv.up) {
    transform: rotate(180deg);
  }
  .cl {
    max-height: 180px;
    overflow-y: auto;
    padding: 0 0 6px;
    font-family: var(--mono);
    font-size: 12px;
  }
  .ll {
    padding: 3px 12px;
    white-space: pre-wrap;
    word-break: break-word;
    border-top: 1px solid color-mix(in srgb, var(--line) 60%, transparent);
  }
  .ll.warn {
    color: #ffd97a;
    background: color-mix(in srgb, #ffd35c 6%, transparent);
  }
  .ll.error {
    color: #ff9da6;
    background: color-mix(in srgb, #ff6b6b 7%, transparent);
  }
  .ll.empty {
    color: var(--faint);
  }
</style>
