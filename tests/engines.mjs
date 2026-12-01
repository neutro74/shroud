// Opens real sites in each engine and reports what the tab shows.
const SITES = (process.env.SITES || 'https://example.com/,https://en.wikipedia.org/wiki/Fog').split(',');
const ENGINES = (process.env.ENGINES || 'scramjet,uv').split(',');

export default async ({ page, BASE }) => {
  page.on('response', (r) => r.status() >= 400 && process.env.V && console.log('[http]', r.status(), r.url().slice(0, 140)));
  if (process.env.WISP) await page.addInitScript((w) => (window.__wisp = w), process.env.WISP);
  await page.goto(BASE);
  await page.waitForTimeout(1500);
  for (const engine of ENGINES) {
    await page.evaluate((e) => {
      const s = JSON.parse(localStorage.getItem('shroud:settings') || '{}');
      s.engine = e;
      if (window.__wisp) s.wisp = window.__wisp;
      localStorage.setItem('shroud:settings', JSON.stringify(s));
    }, engine);
    await page.reload();
    await page.waitForTimeout(2000);
    for (const site of SITES) {
      await page.keyboard.press('Control+k');
      await page.waitForTimeout(300);
      await page.keyboard.type(site);
      await page.keyboard.press('Enter');
      const t0 = Date.now();
      let info;
      for (let i = 0; i < 40; i++) {
        await page.waitForTimeout(500);
        info = await page.evaluate(() => {
          const s = JSON.parse(localStorage.getItem('shroud:session'));
          const tab = s.tabs.find((t) => t.id === s.activeId);
          const f = document.querySelector('iframe.active');
          let title = null, text = null, href = null;
          try { href = f.contentWindow.location.href; title = f.contentDocument.title; text = f.contentDocument.body?.innerText.slice(0, 80).replace(/\s+/g, ' '); } catch (e) { text = 'ERR ' + e.message; }
          return { url: tab.url, tabTitle: tab.title, href, title, text, err: document.querySelector('.error h3')?.textContent };
        });
        if (info.err || (info.title && info.text && info.text.length > 20 && info.url && new URL(info.url).hostname.endsWith(new URL(site).hostname.replace(/^www\./, '')))) break;
      }
      console.log(`${engine.padEnd(10)} ${site} -> ${((Date.now() - t0) / 1000).toFixed(1)}s`, JSON.stringify(info));
      await page.screenshot({ path: `run/shots/${engine}-${new URL(site).hostname}.png` });
    }
  }
};
