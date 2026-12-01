<script>
  // An animated layer over a profile card: sparkles, snow, aurora and so on. Pauses when off screen.
  let { effect: kind = 'none', colors = ['#8b93ff', '#c38bff'] } = $props();
  let canvas = $state();

  const rnd = (a, b) => a + Math.random() * (b - a);

  const KINDS = {
    sparkles: { n: 26, make: (w, h) => ({ x: rnd(0, w), y: rnd(0, h), r: rnd(1, 2.6), p: rnd(0, 6.28), s: rnd(0.6, 1.6) }), draw(c, o, t, col) {
      const a = Math.max(0, Math.sin(o.p + t * o.s * 2));
      c.globalAlpha = a;
      c.fillStyle = col[0];
      c.beginPath();
      const r = o.r * (1 + a);
      c.moveTo(o.x, o.y - r * 2);
      c.quadraticCurveTo(o.x, o.y, o.x + r * 2, o.y);
      c.quadraticCurveTo(o.x, o.y, o.x, o.y + r * 2);
      c.quadraticCurveTo(o.x, o.y, o.x - r * 2, o.y);
      c.quadraticCurveTo(o.x, o.y, o.x, o.y - r * 2);
      c.fill();
    } },
    snow: { n: 45, make: (w, h) => ({ x: rnd(0, w), y: rnd(-h, h), r: rnd(0.8, 2.4), v: rnd(12, 30), d: rnd(0, 6.28) }), step(o, dt, w, h) {
      o.y += o.v * dt;
      o.x += Math.sin(o.d + o.y / 30) * 0.3;
      if (o.y > h + 4) (o.y = -4), (o.x = rnd(0, w));
    }, draw(c, o) {
      c.globalAlpha = 0.85;
      c.fillStyle = '#fff';
      c.beginPath();
      c.arc(o.x, o.y, o.r, 0, 6.28);
      c.fill();
    } },
    embers: { n: 30, make: (w, h) => ({ x: rnd(0, w), y: rnd(0, h * 2), r: rnd(0.8, 2.2), v: rnd(15, 40), life: rnd(0, 1) }), step(o, dt, w, h) {
      o.y -= o.v * dt;
      o.x += Math.sin(o.y / 18) * 0.25;
      if (o.y < -4) (o.y = h + rnd(0, 30)), (o.x = rnd(0, w));
    }, draw(c, o, t, col, w, h) {
      c.globalAlpha = Math.min(1, o.y / h) * 0.9;
      c.fillStyle = '#ffb347';
      c.shadowColor = '#ff7a1a';
      c.shadowBlur = 6;
      c.beginPath();
      c.arc(o.x, o.y, o.r, 0, 6.28);
      c.fill();
      c.shadowBlur = 0;
    } },
    stars: { n: 50, make: (w, h) => ({ x: rnd(0, w), y: rnd(0, h), r: rnd(0.4, 1.4), p: rnd(0, 6.28) }), draw(c, o, t) {
      c.globalAlpha = 0.35 + 0.65 * Math.abs(Math.sin(o.p + t * 0.8));
      c.fillStyle = '#fff';
      c.fillRect(o.x, o.y, o.r * 1.4, o.r * 1.4);
    } },
    rain: { n: 50, make: (w, h) => ({ x: rnd(0, w), y: rnd(-h, h), l: rnd(6, 14), v: rnd(260, 420) }), step(o, dt, w, h) {
      o.y += o.v * dt;
      o.x -= o.v * dt * 0.12;
      if (o.y > h) (o.y = -o.l), (o.x = rnd(0, w + 40));
    }, draw(c, o, t, col) {
      c.globalAlpha = 0.45;
      c.strokeStyle = col[1];
      c.lineWidth = 1;
      c.beginPath();
      c.moveTo(o.x, o.y);
      c.lineTo(o.x - o.l * 0.12, o.y + o.l);
      c.stroke();
    } },
    hearts: { n: 14, make: (w, h) => ({ x: rnd(0, w), y: rnd(0, h * 1.5), s: rnd(4, 8), v: rnd(10, 22), p: rnd(0, 6.28) }), step(o, dt, w, h) {
      o.y -= o.v * dt;
      if (o.y < -10) (o.y = h + 10), (o.x = rnd(0, w));
    }, draw(c, o, t, col, w, h) {
      const x = o.x + Math.sin(o.p + t) * 6;
      c.globalAlpha = Math.min(1, o.y / h + 0.2) * 0.8;
      c.fillStyle = col[0];
      const s = o.s;
      c.beginPath();
      c.moveTo(x, o.y + s * 0.3);
      c.bezierCurveTo(x, o.y, x - s, o.y, x - s, o.y + s * 0.4);
      c.bezierCurveTo(x - s, o.y + s * 0.9, x, o.y + s * 1.1, x, o.y + s * 1.4);
      c.bezierCurveTo(x, o.y + s * 1.1, x + s, o.y + s * 0.9, x + s, o.y + s * 0.4);
      c.bezierCurveTo(x + s, o.y, x, o.y, x, o.y + s * 0.3);
      c.fill();
    } },
    aurora: { n: 3, make: (w, h, i) => ({ i, p: rnd(0, 6.28) }), draw(c, o, t, col, w, h) {
      c.globalAlpha = 0.28;
      const g = c.createLinearGradient(0, 0, w, 0);
      g.addColorStop(0, 'transparent');
      g.addColorStop(0.5, col[o.i % 2]);
      g.addColorStop(1, 'transparent');
      c.fillStyle = g;
      c.beginPath();
      const base = h * (0.18 + o.i * 0.12);
      c.moveTo(0, base);
      for (let x = 0; x <= w; x += 8) c.lineTo(x, base + Math.sin(x / 50 + t * 0.6 + o.p) * 14 + Math.sin(x / 23 + t * 0.9) * 5);
      c.lineTo(w, base + 60);
      c.lineTo(0, base + 60);
      c.fill();
    } },
    waves: { n: 3, make: (w, h, i) => ({ i, p: rnd(0, 6.28) }), draw(c, o, t, col, w, h) {
      c.globalAlpha = 0.16 + o.i * 0.05;
      c.fillStyle = col[o.i % 2];
      c.beginPath();
      const base = h - 30 - o.i * 14;
      c.moveTo(0, h);
      for (let x = 0; x <= w; x += 6) c.lineTo(x, base + Math.sin(x / (40 + o.i * 10) + t * (0.8 + o.i * 0.2) + o.p) * 8);
      c.lineTo(w, h);
      c.fill();
    } },
  };

  $effect(() => {
    if (!canvas || kind === 'none' || kind === 'glitch' || !KINDS[kind]) return;
    if (document.documentElement.dataset.motion === 'none') return;
    const k = KINDS[kind];
    const ctx = canvas.getContext('2d');
    let w = 0;
    let h = 0;
    let parts = [];
    const dpr = Math.min(2, devicePixelRatio || 1);
    const size = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      parts = Array.from({ length: k.n }, (_, i) => k.make(w, h, i));
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(canvas);
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    let raf;
    let last = performance.now();
    const col = [colors[0] || '#8b93ff', colors[1] || colors[0] || '#c38bff'];
    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!visible || document.hidden) return;
      ctx.clearRect(0, 0, w, h);
      const t = now / 1000;
      for (const o of parts) {
        k.step?.(o, dt, w, h);
        ctx.save();
        k.draw(ctx, o, t, col, w, h);
        ctx.restore();
      }
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  });
</script>

{#if kind === 'glitch'}
  <div class="glitch" aria-hidden="true"></div>
{:else if kind !== 'none'}
  <canvas bind:this={canvas} aria-hidden="true"></canvas>
{/if}

<style>
  canvas,
  .glitch {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 3;
  }
  .glitch {
    background: repeating-linear-gradient(0deg, rgba(255, 255, 255, 0.035) 0 1px, transparent 1px 3px);
    mix-blend-mode: overlay;
    animation: glitch 2.8s steps(1) infinite;
  }
  @keyframes glitch {
    0%,
    88%,
    100% {
      clip-path: inset(0);
      transform: none;
      background-color: transparent;
    }
    90% {
      clip-path: inset(20% 0 55% 0);
      transform: translateX(-4px);
      background-color: rgba(255, 0, 90, 0.12);
    }
    93% {
      clip-path: inset(60% 0 12% 0);
      transform: translateX(5px);
      background-color: rgba(0, 220, 255, 0.12);
    }
    96% {
      clip-path: inset(40% 0 40% 0);
      transform: translateX(-2px);
    }
  }
</style>
