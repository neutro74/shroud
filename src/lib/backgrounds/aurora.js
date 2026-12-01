import { Scene, noise2 } from './base.js';

// Slow curtains of light hanging from soft, wandering ribbons. Drawn small and scaled up, which gives
// the glow its blur for free.
const SCALE = 0.125;

export class Aurora extends Scene {
  layout() {
    this.fps = Math.min(this.fps, 40);
    this.off ??= document.createElement('canvas');
    this.off.width = Math.max(8, Math.ceil(this.w * SCALE));
    this.off.height = Math.max(8, Math.ceil(this.h * SCALE));
    this.octx = this.off.getContext('2d');
    this.ribbons = this.palette.ribbons.map((color, i) => ({
      color,
      base: 0.34 + i * 0.17,
      seed: 11 + i * 37.7,
      height: 0.3 + (i % 2) * 0.12,
      speed: 0.035 + i * 0.012,
    }));
    this.grads = null;
  }

  paletteChanged() {
    this.layout();
  }

  frame() {
    const { ctx, w, h, palette: p, time: t, octx, off } = this;
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, p.sky[0]);
    sky.addColorStop(1, p.sky[1]);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    const ow = off.width;
    const oh = off.height;
    octx.clearRect(0, 0, ow, oh);
    for (const r of this.ribbons) {
      const g = octx.createLinearGradient(0, 0, 0, 1);
      g.addColorStop(0, 'rgba(0,0,0,0)');
      g.addColorStop(0.75, r.color);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      octx.fillStyle = g;
      for (let x = 0; x < ow; x++) {
        const nx = x / ow;
        const y = oh * (r.base + noise2(nx * 2.2 + r.seed, t * r.speed) * 0.12 + noise2(nx * 5 + r.seed, t * r.speed * 2) * 0.03);
        const shimmer = 0.5 + 0.5 * noise2(nx * 9 + r.seed * 2, t * r.speed * 3.5);
        const len = oh * r.height * (0.55 + 0.6 * shimmer);
        octx.globalAlpha = Math.min(1, (0.06 + 0.3 * shimmer) * this.intensity);
        octx.setTransform(1, 0, 0, len, x, y - len * 0.75);
        octx.fillRect(0, 0, 1.4, 1);
      }
      octx.setTransform(1, 0, 0, 1, 0, 0);
    }
    octx.globalAlpha = 1;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.globalCompositeOperation = p.dark ? 'lighter' : 'source-over';
    ctx.drawImage(off, 0, 0, w, h);
    ctx.globalCompositeOperation = 'source-over';
  }
}
