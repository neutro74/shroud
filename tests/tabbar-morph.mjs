// Slows animations 8x and photographs the tab bar closing and opening, to check icons travel between layouts.
export default async ({ page, BASE }) => {
  await page.goto(BASE);
  await page.evaluate(() => {
    const id = () => Math.random().toString(36).slice(2);
    const g = id();
    const pin = id();
    localStorage.setItem('shroud:library', JSON.stringify({ pins: [{ id: pin, url: 'https://github.com/', title: 'GitHub' }], bookmarks: [] }));
    const tabs = [
      { id: id(), url: 'https://en.wikipedia.org/wiki/Fog', title: 'Fog - Wikipedia' },
      { id: id(), url: 'https://www.youtube.com/', title: 'YouTube', groupId: g },
      { id: id(), url: 'https://news.ycombinator.com/', title: 'Hacker News', groupId: g },
      { id: id(), url: 'https://duckduckgo.com/', title: 'DuckDuckGo' },
      { id: id(), url: 'shroud://home', title: 'Home' },
    ];
    localStorage.setItem('shroud:session', JSON.stringify({ tabs, activeId: tabs[3].id, groups: [{ id: g, name: 'Watch', color: '#7c9cff', collapsed: false }] }));
  });
  if (process.env.SIDE) await page.evaluate((side) => { const s = JSON.parse(localStorage.getItem('shroud:settings') || '{}'); s.sidebarSide = side; s.wispKey = 'testkey'; localStorage.setItem('shroud:settings', JSON.stringify(s)); }, process.env.SIDE);
  await page.reload();
  await page.waitForTimeout(2500);
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Animation.enable');
  await cdp.send('Animation.setPlaybackRate', { playbackRate: 0.125 });
  const clip = process.env.SIDE === 'right' ? { x: 1440 - 400, y: 40, width: 400, height: 330 } : { x: 0, y: 40, width: 330, height: 330 };
  for (const dir of ['close', 'open']) {
    await page.keyboard.press('Alt+KeyS');
    const t0 = Date.now();
    for (const at of [40, 500, 1000, 1600, 2400, 3800]) {
      await page.waitForTimeout(Math.max(0, at - (Date.now() - t0)));
      await page.screenshot({ path: `run/shots/morph-${dir}-${at}.png`, clip });
    }
  }
};
