export default async ({ page, BASE }) => {
  await page.goto(BASE);
  await page.waitForTimeout(2500);
  await page.screenshot({ path: 'run/shots/home.png' });
};
