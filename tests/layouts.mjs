export default async ({ page, BASE }) => {
  await page.goto(BASE);
  await page.waitForTimeout(1200);
  await page.keyboard.press('Control+k'); await page.keyboard.type('en.wikipedia.org/wiki/Fog'); await page.keyboard.press('Enter');
  await page.waitForTimeout(3500);
  await page.keyboard.press('Alt+KeyT');
  await page.waitForTimeout(300);
  await page.keyboard.press('Control+k'); await page.keyboard.type('github.com'); await page.keyboard.press('Enter');
  await page.waitForTimeout(3500);
  await page.locator('.sidebar .tab', { hasText: 'Wikipedia' }).click({ button: 'right' });
  await page.locator('.menu .item', { hasText: 'Pin' }).first().click();
  await page.waitForTimeout(800);
  await page.screenshot({ path: 'run/shots/layout-sidebar.png' });
  await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('shroud:settings')); s.layout = 'top'; localStorage.setItem('shroud:settings', JSON.stringify(s)); });
  await page.reload();
  await page.waitForTimeout(3500);
  await page.screenshot({ path: 'run/shots/layout-top.png' });
};
