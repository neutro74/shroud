// The new tab page with each background, plus a tooltip and the sidebar mid-animation.
export default async ({ page, BASE }) => {
  for (const kind of ['constellation', 'waves']) {
    await page.goto(BASE);
    await page.evaluate((k) => {
      const s = JSON.parse(localStorage.getItem('shroud:settings') || '{}');
      s.background = { ...(s.background || {}), kind: k };
      localStorage.setItem('shroud:settings', JSON.stringify(s));
    }, kind);
    await page.reload();
    await page.waitForTimeout(2500);
    await page.screenshot({ path: `run/shots/bg-${kind}.png` });
  }
  await page.locator('.sidebar footer .icon-btn').nth(2).hover();
  await page.waitForTimeout(900);
  await page.screenshot({ path: 'run/shots/tooltip.png', clip: { x: 0, y: 760, width: 420, height: 140 } });
  await page.mouse.move(700, 400);
  await page.keyboard.press('Alt+KeyS');
  await page.waitForTimeout(150);
  await page.screenshot({ path: 'run/shots/sidebar-mid.png' });
  await page.waitForTimeout(600);
  await page.screenshot({ path: 'run/shots/sidebar-closed.png' });
  await page.keyboard.press('Alt+KeyS');
  await page.waitForTimeout(600);
};
