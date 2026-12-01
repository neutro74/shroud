// DevTools docked under a proxied page: Elements shows the page's DOM, Console evaluates in the page.
export default async ({ page, BASE }) => {
  await page.goto(BASE);
  if (process.env.ENGINE) {
    await page.evaluate((e) => { const s = JSON.parse(localStorage.getItem('shroud:settings') || '{}'); s.engine = e; localStorage.setItem('shroud:settings', JSON.stringify(s)); }, process.env.ENGINE);
    await page.reload();
  }
  await page.waitForTimeout(1500);
  await page.keyboard.press('Control+k'); await page.keyboard.type(process.env.URL || 'example.com'); await page.keyboard.press('Enter');
  await page.waitForTimeout(4000);
  await page.keyboard.press('Alt+KeyI');
  await page.waitForTimeout(6000);
  await page.screenshot({ path: 'run/shots/devtools-elements.png' });
  const dt = page.frameLocator('.devtools iframe');
  const consoleTab = dt.locator('#tab-console, [aria-label="Console"]').first();
  await consoleTab.click({ timeout: 8000 }).catch((e) => console.log('no console tab', e.message.split('\n')[0]));
  await page.waitForTimeout(1500);
  await page.keyboard.type('document.title + " | " + location.href');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(1500);
  const text = await dt.locator('body').innerText().catch(() => '');
  console.log('console output has title:', /Example Domain|Wikipedia/.test(text), '| real url:', /https:\/\/(example\.com|en\.wikipedia)/.test(text));
  await page.screenshot({ path: 'run/shots/devtools-console.png' });
};
