import { Scene, noise2 } from './base.js';

// Stacked bands of slow, smooth noise waves, each layer its own colour, back to front.
export class Waves extends Scene {
  layout() {
    const n = this.palette.layers.length;
    this.bands = Array.from({ length: n }, (_, i) => {
      const k = i / (n - 1);
      return {
        base: 0.38 + k * 0.5,
        amp: 0.06 + k * 0.05,
        freq: 0.0012 + (1 - k) * 0.0009,
        speed: 0.11 + k * 0.09,
        drift: (i % 2 ? -1 : 1) * (16 + k * 34),
        seed: 17 + i * 41.3,
      };
    });
  }

  frame() {
    const { ctx, w, h, palette: p, time: t } = this;
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, p.sky[0]);
    sky.addColorStop(1, p.sky[1]);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    const step = 28;
    this.bands.forEach((b, i) => {
      const pts = [];
      for (let x = -step; x <= w + step * 2; x += step) {
        const nx = (x + t * b.drift) * b.freq;
        // Two octaves only, kept low so the edge stays soft and rolling.
        const n = noise2(nx, b.seed + t * b.speed) * 0.75 + noise2(nx * 2.1, b.seed * 1.7 + t * b.speed * 1.6) * 0.25;
        pts.push([x, h * (b.base + n * b.amp * this.intensity)]);
      }
      ctx.beginPath();
      ctx.moveTo(pts[0][0], h);
      ctx.lineTo(pts[0][0], pts[0][1]);
      // Curves through midpoints give a continuous, smooth edge.
      for (let j = 1; j < pts.length - 1; j++) {
        const mx = (pts[j][0] + pts[j + 1][0]) / 2;
        const my = (pts[j][1] + pts[j + 1][1]) / 2;
        ctx.quadraticCurveTo(pts[j][0], pts[j][1], mx, my);
      }
      ctx.lineTo(pts[pts.length - 1][0], h);
      ctx.closePath();
      ctx.fillStyle = p.layers[i];
      ctx.fill();
    });
  }
}
