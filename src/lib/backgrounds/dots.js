import { Scene, rgba, noise2 } from './base.js';

// An even grid of dots with slow swells of noise rolling through it, like wind over a field.
const GAP = 26;
const LEVELS = 10;

export class Dots extends Scene {
  layout() {
    this.fps = Math.min(this.fps, 30);
    this.cols = Math.ceil(this.w / GAP) + 1;
    this.rows = Math.ceil(this.h / GAP) + 1;
    this.fills = null;
  }

  paletteChanged() {
    this.fills = null;
  }

  frame() {
    const { ctx, w, h, palette: p, time: t, cols, rows } = this;
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, p.sky[0]);
    sky.addColorStop(1, p.sky[1]);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    this.fills ??= Array.from({ length: LEVELS }, (_, i) => rgba(p.point, 0.08 + (i / (LEVELS - 1)) * 0.5));
    const buckets = Array.from({ length: LEVELS }, () => []);
    const ox = (w - (cols - 1) * GAP) / 2;
    const oy = (h - (rows - 1) * GAP) / 2;
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const x = ox + i * GAP;
        const y = oy + j * GAP;
        const n = noise2(x * 0.0035 + t * 0.07, y * 0.0035 - t * 0.045) * 0.7 + noise2(x * 0.009 - t * 0.05, y * 0.009 + t * 0.03) * 0.3;
        const v = Math.max(0, Math.min(1, (n + 0.35) * 0.95 * this.intensity));
        buckets[Math.min(LEVELS - 1, Math.floor(v * LEVELS))].push(x, y, 0.7 + v * 1.9);
      }
    }
    buckets.forEach((b, k) => {
      if (!b.length) return;
      ctx.fillStyle = this.fills[k];
      ctx.beginPath();
      for (let q = 0; q < b.length; q += 3) {
        ctx.moveTo(b[q] + b[q + 2], b[q + 1]);
        ctx.arc(b[q], b[q + 1], b[q + 2], 0, Math.PI * 2);
      }
      ctx.fill();
    });
  }
}
