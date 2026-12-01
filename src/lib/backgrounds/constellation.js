import { Scene, rgba, noise2 } from './base.js';

// Drifting points, each linked only to its couple of nearest neighbours, so the result reads as loose
// chains and small figures rather than a mesh. Lines fade with distance and ease in and out as
// neighbours change.
const LINKS = 2;

export class Constellation extends Scene {
  layout() {
    const { w, h } = this;
    this.reach = Math.max(110, Math.min(190, Math.sqrt(w * h) / 7));
    const count = Math.round(Math.min(140, Math.max(40, (w * h) / 13000)) * (0.6 + this.intensity * 0.4));
    this.points = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      speed: 5 + Math.random() * 9,
      seed: i * 13.7,
      r: 0.9 + Math.random() * 1.1,
      a: 0.45 + Math.random() * 0.4,
    }));
    this.strength = new Map();
  }

  frame(dt) {
    const { ctx, w, h, palette: p, time: t, reach } = this;
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, p.sky[0]);
    sky.addColorStop(1, p.sky[1]);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    const m = 30;
    for (const q of this.points) {
      // Heading wanders smoothly so paths curve instead of running straight.
      const ang = noise2(q.seed, t * 0.05) * Math.PI * 2;
      q.x += Math.cos(ang) * q.speed * dt;
      q.y += Math.sin(ang) * q.speed * dt;
      if (q.x < -m) q.x += w + 2 * m;
      if (q.x > w + m) q.x -= w + 2 * m;
      if (q.y < -m) q.y += h + 2 * m;
      if (q.y > h + m) q.y -= h + 2 * m;
    }

    // Grid lookup for neighbours within reach.
    const cell = reach;
    const cols = Math.ceil((w + 2 * m) / cell) + 1;
    const grid = new Map();
    this.points.forEach((q, i) => {
      const k = Math.floor((q.x + m) / cell) + Math.floor((q.y + m) / cell) * cols;
      if (!grid.has(k)) grid.set(k, []);
      grid.get(k).push(i);
    });
    const want = new Set();
    this.points.forEach((q, i) => {
      const cx = Math.floor((q.x + m) / cell);
      const cy = Math.floor((q.y + m) / cell);
      const near = [];
      for (let dx = -1; dx <= 1; dx++)
        for (let dy = -1; dy <= 1; dy++) {
          for (const j of grid.get(cx + dx + (cy + dy) * cols) ?? []) {
            if (j === i) continue;
            const o = this.points[j];
            const d = Math.hypot(o.x - q.x, o.y - q.y);
            if (d < reach) near.push([d, j]);
          }
        }
      near.sort((a, b) => a[0] - b[0]);
      for (let n = 0; n < Math.min(LINKS, near.length); n++) {
        const j = near[n][1];
        want.add(i < j ? i * 4096 + j : j * 4096 + i);
      }
    });

    const ease = Math.min(1, dt * 2.5);
    for (const key of want) if (!this.strength.has(key)) this.strength.set(key, 0);
    ctx.lineWidth = 0.8;
    for (const [key, s] of this.strength) {
      const next = s + ((want.has(key) ? 1 : 0) - s) * ease;
      if (next < 0.01 && !want.has(key)) {
        this.strength.delete(key);
        continue;
      }
      this.strength.set(key, next);
      const a = this.points[Math.floor(key / 4096)];
      const b = this.points[key % 4096];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d > reach * 1.15) continue;
      const fadeOut = Math.max(0, 1 - d / (reach * 1.15)) ** 1.6;
      ctx.strokeStyle = rgba(p.line, 0.42 * fadeOut * next);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }

    for (const q of this.points) {
      ctx.fillStyle = rgba(p.point, q.a);
      ctx.beginPath();
      ctx.arc(q.x, q.y, q.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}
