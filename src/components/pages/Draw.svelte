<script>
  // Draw: a whiteboard. Pen (it follows a stylus's pressure), highlighter, eraser, lines, arrows, boxes, circles and
  // text on a canvas you can pan and zoom forever. Drawings are kept in this browser; export one as a picture.
  import { onMount, tick } from 'svelte';
  import { fade, fly, scale } from 'svelte/transition';
  import { cubicOut } from 'svelte/easing';
  import { putFile, getFile, deleteFile, forgetUrl } from '../../lib/db.js';
  import { settings, toast, ui } from '../../lib/state.svelte.js';
  import { tip } from '../../lib/tooltip.js';
  import { Hand, PenLine, Highlighter, Eraser, Minus, MoveUpRight, Square, Circle, Type, Undo2, Redo2, Download, Trash2, ArrowLeft, Plus, ZoomIn, ZoomOut, Copy, X } from '@lucide/svelte';

  /* ---------- the list of drawings ---------- */
  const INDEX = 'shroud:drawings';
  let drawings = $state(JSON.parse(localStorage.getItem(INDEX) || '[]'));
  const saveIndex = () => localStorage.setItem(INDEX, JSON.stringify(drawings));
  let thumbs = $state({});
  async function loadThumbs() {
    for (const d of drawings) {
      const b = await getFile('drawthumb:' + d.id).catch(() => null);
      if (b) thumbs[d.id] = URL.createObjectURL(b);
    }
  }
  onMount(loadThumbs);
  let open = $state(null);
  function create() {
    const d = { id: 'd' + Math.random().toString(36).slice(2, 10), name: 'Untitled', at: Date.now() };
    drawings = [d, ...drawings];
    saveIndex();
    edit(d);
  }
  async function edit(d) {
    const saved = await getFile('draw:' + d.id).catch(() => null);
    items = saved?.items ?? [];
    view = saved?.view ?? { x: 0, y: 0, z: 1 };
    past = [];
    future = [];
    open = d;
    await tick();
    fit();
  }
  function remove(d) {
    if (!confirm(`Delete “${d.name}”?`)) return;
    drawings = drawings.filter((x) => x.id !== d.id);
    saveIndex();
    deleteFile('draw:' + d.id).catch(() => {});
    deleteFile('drawthumb:' + d.id).catch(() => {});
  }
  async function close() {
    await save(true);
    open = null;
  }
  const ago = (t) => {
    const s = (Date.now() - t) / 1000;
    return s < 60 ? 'Just now' : s < 3600 ? `${Math.floor(s / 60)} min ago` : s < 86400 ? `${Math.floor(s / 3600)} hr ago` : new Date(t).toLocaleDateString([], { month: 'short', day: 'numeric' });
  };

  /* ---------- the board ---------- */
  const COLORS = ['ink', '#ff5c5c', '#ffa94d', '#ffd43b', '#51cf66', '#4dabf7', '#9775fa', '#f783ac'];
  const WIDTHS = [2, 5, 12];
  const TOOLS = [
    ['hand', Hand, 'Move around', 'H'],
    ['pen', PenLine, 'Pen', 'P'],
    ['hl', Highlighter, 'Highlighter', 'M'],
    ['eraser', Eraser, 'Eraser', 'E'],
    ['line', Minus, 'Line', 'L'],
    ['arrow', MoveUpRight, 'Arrow', 'A'],
    ['rect', Square, 'Box', 'R'],
    ['ellipse', Circle, 'Circle', 'O'],
    ['text', Type, 'Text', 'T'],
  ];
  let tool = $state('pen');
  let color = $state('ink');
  let wi = $state(1);
  let items = $state.raw([]);
  let past = $state.raw([]);
  let future = $state.raw([]);
  let view = $state({ x: 0, y: 0, z: 1 });
  let canvas = $state();
  let wrap = $state();
  let W = 0;
  let H = 0;
  let live = null;
  let typing = $state(null);
  let spaceDown = false;
  let panning = null;

  const dark = $derived(settings.theme !== 'light');
  const inkOf = (c) => (c === 'ink' ? (dark ? '#f1f1f3' : '#16161a') : c);
  const bg = () => getComputedStyle(wrap).getPropertyValue('--bg').trim() || (dark ? '#0b0b0c' : '#fff');

  function commit(next) {
    past = [...past.slice(-100), items];
    future = [];
    items = next;
    dirty();
  }
  function undo() {
    if (!past.length) return;
    future = [items, ...future];
    items = past[past.length - 1];
    past = past.slice(0, -1);
    dirty();
  }
  function redo() {
    if (!future.length) return;
    past = [...past, items];
    items = future[0];
    future = future.slice(1);
    dirty();
  }
  function clearAll() {
    if (items.length && confirm('Clear the whole board?')) commit([]);
  }

  const toWorld = (sx, sy) => [(sx - view.x) / view.z, (sy - view.y) / view.z];
  function resize() {
    if (!canvas || !wrap) return;
    const r = wrap.getBoundingClientRect();
    W = r.width;
    H = r.height;
    const dpr = devicePixelRatio || 1;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    draw();
  }
  // A new or empty board starts with its middle at the window's middle.
  function fit() {
    resize();
    if (!items.length && view.x === 0 && view.y === 0) view = { x: W / 2, y: H / 2, z: 1 };
    draw();
  }

  let frame = 0;
  function draw() {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(paint);
  }
  function paint() {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = devicePixelRatio || 1;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    dots(ctx, dpr);
    ctx.setTransform(dpr * view.z, 0, 0, dpr * view.z, dpr * view.x, dpr * view.y);
    for (const it of items) render(ctx, it);
    if (live) render(ctx, live);
  }
  function dots(ctx, dpr) {
    const step = 28 * view.z;
    if (step < 9) return;
    ctx.fillStyle = dark ? 'rgba(255,255,255,0.09)' : 'rgba(0,0,0,0.12)';
    const ox = ((view.x % step) + step) % step;
    const oy = ((view.y % step) + step) % step;
    const r = Math.max(0.8, Math.min(1.4, view.z)) * dpr;
    for (let x = ox; x < W; x += step) for (let y = oy; y < H; y += step) ctx.fillRect(x * dpr - r / 2, y * dpr - r / 2, r, r);
  }
  function render(ctx, it) {
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = ctx.fillStyle = inkOf(it.c);
    if (it.t === 'pen' || it.t === 'hl') {
      const p = it.pts;
      if (it.t === 'hl') {
        ctx.globalAlpha = 0.35;
        ctx.lineWidth = it.w * 3.2;
        ctx.lineCap = 'butt';
        ctx.beginPath();
        ctx.moveTo(p[0], p[1]);
        for (let i = 3; i < p.length - 3; i += 3) ctx.quadraticCurveTo(p[i], p[i + 1], (p[i] + p[i + 3]) / 2, (p[i + 1] + p[i + 4]) / 2);
        ctx.lineTo(p[p.length - 3], p[p.length - 2]);
        ctx.stroke();
      } else if (p.length <= 3) {
        ctx.beginPath();
        ctx.arc(p[0], p[1], (it.w * (p[2] || 0.5) + it.w / 2) / 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Segment by segment, so pressure can change the width along the way.
        let px = p[0];
        let py = p[1];
        for (let i = 3; i < p.length; i += 3) {
          const mx = i + 3 < p.length ? (p[i] + p[i + 3]) / 2 : p[i];
          const my = i + 3 < p.length ? (p[i + 1] + p[i + 4]) / 2 : p[i + 1];
          ctx.lineWidth = it.w * (0.45 + (p[i + 2] ?? 0.5) * 1.1);
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.quadraticCurveTo(p[i], p[i + 1], mx, my);
          ctx.stroke();
          px = mx;
          py = my;
        }
      }
    } else if (it.t === 'line' || it.t === 'arrow') {
      ctx.lineWidth = it.w;
      ctx.beginPath();
      ctx.moveTo(it.a[0], it.a[1]);
      ctx.lineTo(it.b[0], it.b[1]);
      ctx.stroke();
      if (it.t === 'arrow') {
        const ang = Math.atan2(it.b[1] - it.a[1], it.b[0] - it.a[0]);
        const len = Math.max(12, it.w * 4);
        ctx.beginPath();
        ctx.moveTo(it.b[0] - len * Math.cos(ang - 0.45), it.b[1] - len * Math.sin(ang - 0.45));
        ctx.lineTo(it.b[0], it.b[1]);
        ctx.lineTo(it.b[0] - len * Math.cos(ang + 0.45), it.b[1] - len * Math.sin(ang + 0.45));
        ctx.stroke();
      }
    } else if (it.t === 'rect') {
      ctx.lineWidth = it.w;
      const x = Math.min(it.a[0], it.b[0]);
      const y = Math.min(it.a[1], it.b[1]);
      const w = Math.abs(it.b[0] - it.a[0]);
      const h = Math.abs(it.b[1] - it.a[1]);
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, Math.min(10, w / 4, h / 4));
      ctx.stroke();
    } else if (it.t === 'ellipse') {
      ctx.lineWidth = it.w;
      ctx.beginPath();
      ctx.ellipse((it.a[0] + it.b[0]) / 2, (it.a[1] + it.b[1]) / 2, Math.abs(it.b[0] - it.a[0]) / 2, Math.abs(it.b[1] - it.a[1]) / 2, 0, 0, Math.PI * 2);
      ctx.stroke();
    } else if (it.t === 'text') {
      ctx.font = `600 ${it.size}px ${getComputedStyle(document.body).fontFamily}`;
      ctx.textBaseline = 'top';
      it.text.split('\n').forEach((line, i) => ctx.fillText(line, it.a[0], it.a[1] + i * it.size * 1.25));
    }
    ctx.restore();
  }

  /* ---------- drawing with the pointer ---------- */
  const pressureOf = (e) => (e.pointerType === 'pen' && e.pressure > 0 ? e.pressure : 0.5);
  function down(e) {
    if (typing) return commitText();
    if (e.button === 1 || e.button === 2 || tool === 'hand' || spaceDown) {
      panning = { x: e.clientX, y: e.clientY, vx: view.x, vy: view.y };
      canvas.setPointerCapture(e.pointerId);
      return;
    }
    if (e.button !== 0) return;
    const r = canvas.getBoundingClientRect();
    const [x, y] = toWorld(e.clientX - r.left, e.clientY - r.top);
    canvas.setPointerCapture(e.pointerId);
    const w = WIDTHS[wi];
    if (tool === 'pen' || tool === 'hl') live = { t: tool, c: color, w, pts: [x, y, pressureOf(e)] };
    else if (['line', 'arrow', 'rect', 'ellipse'].includes(tool)) live = { t: tool, c: color, w, a: [x, y], b: [x, y] };
    else if (tool === 'eraser') {
      live = null;
      erasing = { gone: new Set() };
      eraseAt(x, y);
    } else if (tool === 'text') {
      e.preventDefault();
      typing = { x, y, sx: e.clientX - r.left, sy: e.clientY - r.top, text: '' };
      tick().then(() => document.querySelector('.dw-text')?.focus());
    }
    draw();
  }
  let erasing = null;
  function move(e) {
    if (panning) {
      view = { ...view, x: panning.vx + e.clientX - panning.x, y: panning.vy + e.clientY - panning.y };
      return draw();
    }
    const r = canvas.getBoundingClientRect();
    if (erasing) {
      for (const ev of e.getCoalescedEvents?.() ?? [e]) eraseAt(...toWorld(ev.clientX - r.left, ev.clientY - r.top));
      return;
    }
    if (!live) return;
    if (live.pts) {
      for (const ev of e.getCoalescedEvents?.() ?? [e]) {
        const [x, y] = toWorld(ev.clientX - r.left, ev.clientY - r.top);
        const n = live.pts.length;
        if (Math.hypot(x - live.pts[n - 3], y - live.pts[n - 2]) * view.z < 1.5) continue;
        live.pts.push(x, y, pressureOf(ev));
      }
    } else {
      let [x, y] = toWorld(e.clientX - r.left, e.clientY - r.top);
      // Shift: straight lines at 45° steps, squares and circles.
      if (e.shiftKey) {
        const dx = x - live.a[0];
        const dy = y - live.a[1];
        if (live.t === 'rect' || live.t === 'ellipse') {
          const s = Math.max(Math.abs(dx), Math.abs(dy));
          x = live.a[0] + Math.sign(dx || 1) * s;
          y = live.a[1] + Math.sign(dy || 1) * s;
        } else {
          const ang = Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) * (Math.PI / 4);
          const len = Math.hypot(dx, dy);
          x = live.a[0] + Math.cos(ang) * len;
          y = live.a[1] + Math.sin(ang) * len;
        }
      }
      live.b = [x, y];
    }
    draw();
  }
  function up() {
    if (panning) {
      panning = null;
      return dirty(false);
    }
    if (erasing) {
      if (erasing.gone.size) commit(items.filter((it) => !erasing.gone.has(it)));
      erasing = null;
      return draw();
    }
    if (!live) return;
    const it = live;
    live = null;
    const tiny = it.a && Math.hypot(it.b[0] - it.a[0], it.b[1] - it.a[1]) < 2;
    if (!tiny) commit([...items, it]);
    draw();
  }
  // The eraser takes whole strokes it touches.
  function eraseAt(x, y) {
    const r = 10 / view.z;
    let hit = false;
    for (const it of items) {
      if (erasing.gone.has(it)) continue;
      if (near(it, x, y, r + (it.w ?? 0) / 2)) {
        erasing.gone.add(it);
        hit = true;
      }
    }
    if (hit) paintWithout(erasing.gone);
  }
  function paintWithout(gone) {
    const all = items;
    items = all.filter((it) => !gone.has(it));
    paint();
    items = all;
  }
  const segDist = (px, py, ax, ay, bx, by) => {
    const dx = bx - ax;
    const dy = by - ay;
    const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy || 1)));
    return Math.hypot(px - ax - t * dx, py - ay - t * dy);
  };
  function near(it, x, y, r) {
    if (it.pts) {
      const p = it.pts;
      if (p.length <= 3) return Math.hypot(x - p[0], y - p[1]) < r;
      for (let i = 3; i < p.length; i += 3) if (segDist(x, y, p[i - 3], p[i - 2], p[i], p[i + 1]) < r * (it.t === 'hl' ? 2.5 : 1)) return true;
      return false;
    }
    if (it.t === 'line' || it.t === 'arrow') return segDist(x, y, it.a[0], it.a[1], it.b[0], it.b[1]) < r;
    const x0 = Math.min(it.a[0], it.b?.[0] ?? it.a[0]);
    const y0 = Math.min(it.a[1], it.b?.[1] ?? it.a[1]);
    const x1 = Math.max(it.a[0], it.b?.[0] ?? it.a[0]);
    const y1 = Math.max(it.a[1], it.b?.[1] ?? it.a[1]);
    if (it.t === 'rect') return [[x0, y0, x1, y0], [x1, y0, x1, y1], [x1, y1, x0, y1], [x0, y1, x0, y0]].some(([a, b, c, d]) => segDist(x, y, a, b, c, d) < r);
    if (it.t === 'ellipse') {
      const cx = (x0 + x1) / 2;
      const cy = (y0 + y1) / 2;
      const rx = (x1 - x0) / 2 || 1;
      const ry = (y1 - y0) / 2 || 1;
      const k = Math.hypot((x - cx) / rx, (y - cy) / ry);
      return Math.abs(k - 1) * Math.min(rx, ry) < r;
    }
    if (it.t === 'text') {
      const lines = it.text.split('\n');
      const w = Math.max(...lines.map((l) => l.length)) * it.size * 0.55;
      return x > it.a[0] - r && x < it.a[0] + w + r && y > it.a[1] - r && y < it.a[1] + lines.length * it.size * 1.25 + r;
    }
    return false;
  }
  function commitText() {
    const t = typing;
    typing = null;
    if (t?.text.trim()) commit([...items, { t: 'text', c: color, w: 0, a: [t.x, t.y], text: t.text, size: [18, 28, 44][wi] }]);
    draw();
  }

  function wheel(e) {
    e.preventDefault();
    const r = canvas.getBoundingClientRect();
    if (e.ctrlKey || e.metaKey) {
      zoomAt(e.clientX - r.left, e.clientY - r.top, Math.exp(-e.deltaY * 0.01));
    } else {
      view = { ...view, x: view.x - e.deltaX, y: view.y - e.deltaY };
      draw();
      dirty(false);
    }
  }
  function zoomAt(sx, sy, k) {
    const z = Math.max(0.1, Math.min(8, view.z * k));
    const [wx, wy] = toWorld(sx, sy);
    view = { x: sx - wx * z, y: sy - wy * z, z };
    draw();
    dirty(false);
  }
  const zoomBy = (k) => zoomAt(W / 2, H / 2, k);
  function resetView() {
    if (!items.length) return (view = { x: W / 2, y: H / 2, z: 1 }), draw();
    // Fit everything on the board in the window.
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const it of items) {
      const pts = it.pts ? it.pts.filter((_, i) => i % 3 !== 2) : [...it.a, ...(it.b ?? [it.a[0] + (it.text?.length ?? 1) * (it.size ?? 20) * 0.55, it.a[1] + (it.size ?? 20)])];
      for (let i = 0; i < pts.length; i += 2) {
        x0 = Math.min(x0, pts[i]);
        x1 = Math.max(x1, pts[i]);
        y0 = Math.min(y0, pts[i + 1]);
        y1 = Math.max(y1, pts[i + 1]);
      }
    }
    const z = Math.max(0.1, Math.min(2, Math.min((W - 160) / (x1 - x0 || 1), (H - 200) / (y1 - y0 || 1))));
    view = { z, x: W / 2 - ((x0 + x1) / 2) * z, y: H / 2 - ((y0 + y1) / 2) * z };
    draw();
  }

  /* ---------- keeping it ---------- */
  let saveTimer;
  function dirty(content = true) {
    if (!open) return;
    if (content) open.at = Date.now();
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => save(content), 700);
  }
  async function save(thumbToo = true) {
    clearTimeout(saveTimer);
    if (!open) return;
    const d = open;
    await putFile('draw:' + d.id, $state.snapshot({ items, view })).catch(() => toast('Couldn’t save the drawing here.', { icon: 'alert' }));
    drawings = drawings.map((x) => (x.id === d.id ? { ...x, name: d.name, at: d.at } : x));
    saveIndex();
    if (thumbToo) {
      const blob = await snapshot(480, 300);
      if (blob) {
        await putFile('drawthumb:' + d.id, blob).catch(() => {});
        if (thumbs[d.id]) URL.revokeObjectURL(thumbs[d.id]);
        thumbs[d.id] = URL.createObjectURL(blob);
        forgetUrl('drawthumb:' + d.id);
      }
    }
  }
  // The board as a picture: everything on it, framed with a margin (or a fixed size, for the thumbnails).
  function snapshot(tw = 0, th = 0) {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const it of items) {
      const pts = it.pts ? it.pts.filter((_, i) => i % 3 !== 2) : [...it.a, ...(it.b ?? [it.a[0] + Math.max(...it.text.split('\n').map((l) => l.length)) * it.size * 0.6, it.a[1] + it.text.split('\n').length * it.size * 1.25])];
      for (let i = 0; i < pts.length; i += 2) {
        x0 = Math.min(x0, pts[i]);
        x1 = Math.max(x1, pts[i]);
        y0 = Math.min(y0, pts[i + 1]);
        y1 = Math.max(y1, pts[i + 1]);
      }
    }
    const c = document.createElement('canvas');
    const ctx = c.getContext('2d');
    if (!items.length) {
      c.width = tw || 800;
      c.height = th || 500;
      ctx.fillStyle = bg();
      ctx.fillRect(0, 0, c.width, c.height);
      return new Promise((r) => c.toBlob(r, 'image/png'));
    }
    const pad = 40;
    const bw = x1 - x0 + pad * 2;
    const bh = y1 - y0 + pad * 2;
    const k = tw ? Math.min(tw / bw, th / bh, 2) : Math.min(2, 4000 / Math.max(bw, bh));
    c.width = tw || Math.ceil(bw * k);
    c.height = th || Math.ceil(bh * k);
    ctx.fillStyle = bg();
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.setTransform(k, 0, 0, k, (c.width - bw * k) / 2 + (pad - x0) * k, (c.height - bh * k) / 2 + (pad - y0) * k);
    for (const it of items) render(ctx, it);
    return new Promise((r) => c.toBlob(r, 'image/png'));
  }
  async function exportPng() {
    const blob = await snapshot();
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${(open?.name || 'Drawing').replace(/[\\/:*?"<>|]/g, '')}.png`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }
  async function copyPng() {
    try {
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': snapshot() })]);
      toast('Copied as a picture', { icon: 'check' });
    } catch {
      toast('This browser won’t copy pictures; use Download.', { icon: 'alert' });
    }
  }

  function onKey(e) {
    if (!open || e.target.closest?.('input, textarea')) return;
    const k = e.key.toLowerCase();
    if ((e.ctrlKey || e.metaKey) && k === 'z') {
      e.preventDefault();
      e.shiftKey ? redo() : undo();
      return;
    }
    if ((e.ctrlKey || e.metaKey) && k === 'y') return e.preventDefault(), redo();
    if ((e.ctrlKey || e.metaKey) && k === 'c') return e.preventDefault(), copyPng();
    if (e.code === 'Space') {
      spaceDown = true;
      return e.preventDefault();
    }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const t = TOOLS.find((x) => x[3].toLowerCase() === k);
    if (t) tool = t[0];
    if (k === '[') wi = Math.max(0, wi - 1);
    if (k === ']') wi = Math.min(2, wi + 1);
    if (k === '0') resetView();
  }
  $effect(() => {
    dark;
    draw();
  });
  $effect(() => {
    if (!wrap) return;
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    return () => ro.disconnect();
  });
  const cursor = $derived(tool === 'hand' ? 'grab' : tool === 'text' ? 'text' : tool === 'eraser' ? 'cell' : 'crosshair');
</script>

<svelte:window onkeydown={(e) => ui.space === 'apps' && onKey(e)} onkeyup={(e) => e.code === 'Space' && (spaceDown = false)} />

{#if !open}
  <div class="gal" in:fade={{ duration: 220 }}>
    <div class="gi">
      <header>
        <h1>Draw</h1>
        <button class="new" onclick={create}><Plus size={17} /> New drawing</button>
      </header>
      <div class="grid">
        <button class="card blank" onclick={create} in:scale={{ start: 0.96, duration: 300 }}>
          <span class="pl"><Plus size={28} strokeWidth={1.5} /></span>
          <b>New drawing</b>
        </button>
        {#each drawings as d, i (d.id)}
          <div class="card" style:--i={i}>
            <button class="open" onclick={() => edit(d)}>
              <span class="th">{#if thumbs[d.id]}<img src={thumbs[d.id]} alt="" />{/if}</span>
              <b>{d.name}</b>
              <em>{ago(d.at)}</em>
            </button>
            <button class="del" onclick={() => remove(d)} use:tip={'Delete'}><X size={14} /></button>
          </div>
        {/each}
      </div>
    </div>
  </div>
{:else}
  <div class="ed" bind:this={wrap} in:fade={{ duration: 220 }}>
    <canvas
      bind:this={canvas}
      style:cursor={panning ? 'grabbing' : cursor}
      onpointerdown={down}
      onpointermove={move}
      onpointerup={up}
      onpointercancel={up}
      onwheel={wheel}
      oncontextmenu={(e) => e.preventDefault()}
    ></canvas>

    {#if typing}
      <!-- svelte-ignore a11y_autofocus -->
      <textarea
        class="dw-text"
        bind:value={typing.text}
        style:left="{typing.sx}px"
        style:top="{typing.sy}px"
        style:font-size="{[18, 28, 44][wi] * view.z}px"
        style:color={inkOf(color)}
        onkeydown={(e) => {
          if (e.key === 'Escape' || (e.key === 'Enter' && (e.ctrlKey || e.metaKey))) commitText();
        }}
        onblur={commitText}
        placeholder="Type"
        rows="1"
      ></textarea>
    {/if}

    <div class="tl" in:fly={{ y: -10, duration: 320, easing: cubicOut }}>
      <button class="ib" onclick={close} use:tip={'All drawings'}><ArrowLeft size={17} /></button>
      <input class="name" bind:value={open.name} onchange={() => dirty()} spellcheck="false" />
    </div>

    <div class="bar" in:fly={{ y: -10, duration: 360, delay: 60, easing: cubicOut }}>
      {#each TOOLS as [id, Icon, label, key] (id)}
        <button class="tb" class:on={tool === id} onclick={() => (tool = id)} use:tip={{ label, keys: key }}><Icon size={17} strokeWidth={1.8} /></button>
      {/each}
      <span class="sep"></span>
      {#each COLORS as c (c)}
        <button class="sw" class:on={color === c} style:--c={inkOf(c)} onclick={() => (color = c)} aria-label="Colour"></button>
      {/each}
      <span class="sep"></span>
      {#each WIDTHS as w, i (w)}
        <button class="tb" class:on={wi === i} onclick={() => (wi = i)} use:tip={['Thin', 'Medium', 'Thick'][i]}><i class="dot" style:width="{4 + i * 4}px" style:height="{4 + i * 4}px"></i></button>
      {/each}
    </div>

    <div class="tr" in:fly={{ y: -10, duration: 320, easing: cubicOut }}>
      <button class="ib" onclick={undo} disabled={!past.length} use:tip={{ label: 'Undo', keys: 'Ctrl+Z' }}><Undo2 size={16} /></button>
      <button class="ib" onclick={redo} disabled={!future.length} use:tip={{ label: 'Redo', keys: 'Ctrl+Shift+Z' }}><Redo2 size={16} /></button>
      <button class="ib" onclick={copyPng} disabled={!items.length} use:tip={{ label: 'Copy as a picture', keys: 'Ctrl+C' }}><Copy size={16} /></button>
      <button class="ib" onclick={exportPng} disabled={!items.length} use:tip={'Download as PNG'}><Download size={16} /></button>
      <button class="ib" onclick={clearAll} disabled={!items.length} use:tip={'Clear the board'}><Trash2 size={16} /></button>
    </div>

    <div class="zm">
      <button onclick={() => zoomBy(1 / 1.25)} use:tip={'Zoom out'}><ZoomOut size={15} /></button>
      <button class="pc" onclick={resetView} use:tip={{ label: 'Fit everything', keys: '0' }}>{Math.round(view.z * 100)}%</button>
      <button onclick={() => zoomBy(1.25)} use:tip={'Zoom in'}><ZoomIn size={15} /></button>
    </div>

    {#if !items.length && !live && !typing}
      <p class="hint" transition:fade={{ duration: 200 }}>Draw anywhere. Hold Space (or the right mouse button) and drag to move around; Ctrl and scroll to zoom.</p>
    {/if}
  </div>
{/if}

<style>
  .gal {
    position: absolute;
    inset: 0;
    overflow-y: auto;
    background: var(--bg);
  }
  .gi {
    max-width: 1080px;
    margin: 0 auto;
    padding: 7vh 32px 60px;
  }
  header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 26px;
  }
  h1 {
    margin: 0;
    font-size: 30px;
    font-weight: 750;
    letter-spacing: -0.025em;
  }
  .new {
    display: flex;
    align-items: center;
    gap: 8px;
    height: 42px;
    padding: 0 18px;
    border-radius: 99px;
    background: var(--text);
    color: var(--bg);
    font-weight: 650;
    transition: transform 220ms var(--spring);
  }
  .new:hover {
    transform: scale(1.03);
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
    gap: 16px;
  }
  .card {
    position: relative;
    animation: rise 420ms var(--ease) both;
    animation-delay: calc(var(--i, 0) * 35ms);
  }
  @keyframes rise {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
  }
  .open,
  .blank {
    display: flex;
    flex-direction: column;
    gap: 2px;
    width: 100%;
    text-align: left;
  }
  .th,
  .pl {
    display: grid;
    place-items: center;
    aspect-ratio: 16 / 10;
    margin-bottom: 10px;
    border-radius: 16px;
    overflow: hidden;
    background: color-mix(in srgb, var(--text) 4.5%, transparent);
    transition:
      transform 300ms var(--spring),
      box-shadow 300ms;
  }
  .pl {
    color: var(--muted);
    outline: 1px dashed color-mix(in srgb, var(--text) 16%, transparent);
    outline-offset: -1px;
    background: none;
  }
  .open:hover .th,
  .blank:hover .pl {
    transform: translateY(-3px);
    box-shadow: 0 20px 40px -24px rgba(0, 0, 0, 0.8);
  }
  .blank:hover .pl {
    color: var(--text);
  }
  .th img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .card b,
  .blank b {
    padding: 0 4px;
    font-size: 14px;
    font-weight: 600;
  }
  .card em {
    padding: 0 4px;
    font-style: normal;
    font-size: 12.5px;
    color: var(--faint);
  }
  .del {
    position: absolute;
    top: 8px;
    right: 8px;
    display: grid;
    place-items: center;
    width: 28px;
    height: 28px;
    border-radius: 50%;
    background: rgba(0, 0, 0, 0.55);
    color: #fff;
    opacity: 0;
    transition: opacity var(--t-fast);
  }
  .card:hover .del {
    opacity: 1;
  }
  .ed {
    position: absolute;
    inset: 0;
    overflow: hidden;
    background: var(--bg);
  }
  canvas {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    touch-action: none;
  }
  .tl,
  .tr,
  .bar,
  .zm {
    position: absolute;
    display: flex;
    align-items: center;
    gap: 2px;
    padding: 5px;
    border-radius: 16px;
    background: color-mix(in srgb, var(--surface) 82%, transparent);
    backdrop-filter: blur(16px);
    box-shadow: 0 14px 40px -18px rgba(0, 0, 0, 0.75);
  }
  .tl {
    top: 14px;
    left: 54px;
  }
  .name {
    width: 180px;
    height: 34px;
    padding: 0 8px;
    border: 0;
    border-radius: 10px;
    outline: none;
    background: none;
    color: var(--text);
    font: 600 14px var(--font);
  }
  .name:focus {
    background: color-mix(in srgb, var(--text) 6%, transparent);
  }
  .bar {
    top: 14px;
    left: 50%;
    translate: -50% 0;
  }
  .tr {
    top: 14px;
    right: 14px;
  }
  .zm {
    right: 14px;
    bottom: 14px;
  }
  .ib,
  .tb,
  .zm button {
    display: grid;
    place-items: center;
    width: 36px;
    height: 36px;
    border-radius: 11px;
    color: var(--muted);
    transition:
      background var(--t-fast),
      color var(--t-fast),
      transform 200ms var(--spring);
  }
  .ib:hover:not(:disabled),
  .tb:hover,
  .zm button:hover {
    background: var(--hover);
    color: var(--text);
  }
  .ib:disabled {
    opacity: 0.3;
  }
  .tb:active,
  .ib:active {
    transform: scale(0.92);
  }
  .tb.on {
    background: var(--text);
    color: var(--bg);
  }
  .dot {
    border-radius: 50%;
    background: currentColor;
  }
  .sep {
    width: 1px;
    height: 22px;
    margin: 0 5px;
    background: color-mix(in srgb, var(--text) 12%, transparent);
  }
  .sw {
    width: 22px;
    height: 22px;
    margin: 0 2px;
    border-radius: 50%;
    background: var(--c);
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.12);
    transition: transform 200ms var(--spring);
  }
  .sw:hover {
    transform: scale(1.12);
  }
  .sw.on {
    box-shadow:
      0 0 0 2px var(--surface),
      0 0 0 4px var(--c);
  }
  .zm .pc {
    width: 54px;
    font-size: 12.5px;
    font-variant-numeric: tabular-nums;
  }
  .dw-text {
    position: absolute;
    z-index: 5;
    min-width: 40px;
    margin: 0;
    padding: 0;
    border: 0;
    outline: 1px dashed color-mix(in srgb, var(--text) 30%, transparent);
    background: none;
    font-family: inherit;
    font-weight: 600;
    line-height: 1.25;
    resize: none;
    field-sizing: content;
  }
  .hint {
    position: absolute;
    left: 50%;
    bottom: 28px;
    translate: -50% 0;
    margin: 0;
    font-size: 13px;
    color: var(--faint);
    pointer-events: none;
    text-align: center;
  }
</style>
