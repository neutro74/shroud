export default async ({ page, BASE }) => {
  const shot = (n) => page.screenshot({ path: `run/shots/tour-${n}.png` });
  await page.goto(BASE);
  await page.waitForTimeout(1500);
  // a couple of tabs, a group, a pin, a bookmark
  await page.keyboard.press('Control+k'); await page.keyboard.type('en.wikipedia.org/wiki/Fog'); await page.keyboard.press('Enter');
  await page.waitForTimeout(3500);
  await page.keyboard.press('Alt+KeyB');
  await page.keyboard.press('Alt+KeyT'); await page.waitForTimeout(300);
  await page.keyboard.press('Control+k'); await page.keyboard.type('github.com'); await page.keyboard.press('Enter');
  await page.waitForTimeout(3000);
  await page.keyboard.press('Alt+KeyT'); await page.waitForTimeout(300);
  await page.keyboard.press('Control+k'); await page.keyboard.type('example.com'); await page.keyboard.press('Enter');
  await page.waitForTimeout(2000);
  await page.evaluate(() => {
    const s = JSON.parse(localStorage.getItem('shroud:session'));
  });
  // right-click the github tab, add to new group
  const tabs = page.locator('.sidebar .tab');
  await tabs.nth(1).click({ button: 'right' });
  await page.waitForTimeout(400);
  await shot('1-menu');
  await page.locator('.menu .item', { hasText: 'Add to new group' }).click();
  await page.waitForTimeout(400);
  await page.waitForTimeout(400);
  await shot('1b-after-group');
  await page.locator('.sidebar .tab', { hasText: 'Wikipedia' }).click({ button: 'right' });
  await page.waitForTimeout(300);
  await page.locator('.menu .item', { hasText: 'Pin' }).first().click();
  await page.waitForTimeout(600);
  await shot('2-sidebar');
  await page.keyboard.press('Control+k'); await page.keyboard.type('fog');
  await page.waitForTimeout(900);
  await shot('3-omnibox');
  await page.keyboard.press('Escape');
  for (const sec of ['appearance', 'background', 'engine', 'cloak']) {
    await page.evaluate((s) => { window.__s = s; }, sec);
    await page.keyboard.press('Alt+Comma');
    await page.waitForTimeout(300);
    await page.locator('.sheet nav button', { hasText: { appearance: 'Appearance', background: 'Background', engine: 'Engine', cloak: 'Cloaking' }[sec] }).click();
    await page.waitForTimeout(700);
    await shot('4-settings-' + sec);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(300);
  }
  // top layout + ocean + paper
  await page.keyboard.press('Alt+Comma');
  await page.locator('.sheet nav button', { hasText: 'Appearance' }).click();
  await page.locator('.layout', { hasText: 'Top bar' }).click();
  await page.locator('.theme', { hasText: 'Paper' }).click();
  await page.locator('.sheet nav button', { hasText: 'Background' }).click();
  await page.locator('.kind', { hasText: 'Ocean' }).click();
  await page.keyboard.press('Escape');
  await page.waitForTimeout(500);
  await shot('5-top-paper');
  await page.keyboard.press('Alt+KeyT');
  await page.waitForTimeout(1200);
  await page.mouse.move(700, 700); await page.mouse.move(900, 720, { steps: 8 });
  await page.waitForTimeout(400);
  await shot('6-top-paper-home');
};
