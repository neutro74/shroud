import { Scene, rgba } from './base.js';

// A deep, quiet starfield: three layers drifting at different speeds, each star twinkling on its own,
// and now and then a shooting star.
export class Stars extends Scene {
  layout() {
    const { w, h } = this;
    const count = Math.round(Math.min(420, (w * h) / 4200) * (0.6 + this.intensity * 0.4));
    this.stars = Array.from({ length: count }, () => {
      const depth = Math.random() ** 2;
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        depth,
        r: 0.35 + depth * 1.25,
        a: 0.25 + depth * 0.6,
        tw: 0.6 + Math.random() * 2.2,
        ph: Math.random() * Math.PI * 2,
      };
    });
    this.shooting = null;
    this.nextShot = 4 + Math.random() * 8;
  }

  frame(dt) {
    const { ctx, w, h, palette: p, time: t } = this;
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, p.sky[0]);
    sky.addColorStop(1, p.sky[1]);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = p.point;
    for (const s of this.stars) {
      s.x -= (2 + s.depth * 9) * dt;
      s.y += (0.6 + s.depth * 2.5) * dt;
      if (s.x < -2) s.x += w + 4;
      if (s.y > h + 2) s.y -= h + 4;
      ctx.globalAlpha = s.a * (0.55 + 0.45 * Math.sin(t * s.tw + s.ph));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    this.nextShot -= dt;
    if (!this.shooting && this.nextShot <= 0 && dt > 0) {
      const ang = Math.PI * (0.78 + Math.random() * 0.12);
      this.shooting = { x: w * (0.3 + Math.random() * 0.7), y: h * Math.random() * 0.4, vx: Math.cos(ang) * 620, vy: -Math.sin(ang) * -620, life: 0 };
      this.nextShot = 7 + Math.random() * 12;
    }
    const m = this.shooting;
    if (m) {
      m.life += dt;
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      const fade = Math.min(1, m.life * 4) * Math.max(0, 1 - m.life / 0.9);
      const tail = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * 0.16, m.y - m.vy * 0.16);
      tail.addColorStop(0, rgba(p.point, 0.85 * fade));
      tail.addColorStop(1, rgba(p.point, 0));
      ctx.strokeStyle = tail;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(m.x, m.y);
      ctx.lineTo(m.x - m.vx * 0.16, m.y - m.vy * 0.16);
      ctx.stroke();
      if (m.life > 0.9) this.shooting = null;
    }
  }
}
