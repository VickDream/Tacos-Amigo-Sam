export default async function (page) {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.screenshot({ path: 'scripts/mobile-360.png' });
  await page.setViewportSize({ width: 320, height: 800 });
  await page.screenshot({ path: 'scripts/mobile-320.png' });
  return { done: true };
}
