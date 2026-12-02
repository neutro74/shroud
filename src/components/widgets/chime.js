// A soft two-note chime for widgets that finish something (the focus timer).
export function blipDone() {
  try {
    const ac = new AudioContext();
    [[660, 0], [880, 0.18]].forEach(([f, at]) => {
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, ac.currentTime + at);
      g.gain.exponentialRampToValueAtTime(0.14, ac.currentTime + at + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + at + 0.6);
      o.connect(g).connect(ac.destination);
      o.start(ac.currentTime + at);
      o.stop(ac.currentTime + at + 0.65);
    });
    setTimeout(() => ac.close(), 1200);
  } catch {}
}
