export default async function run(page) {
  for (const width of [360, 390, 412]) {
    await page.setViewportSize({ width, height: 844 });
    await page.waitForTimeout(500);
    await page.screenshot({ path: `mobile-${width}.png`, fullPage: false });
    const info = await page.locator('.store-header__info').boundingBox();
    const loc = await page.locator('.store-header__info .pill--location').boundingBox();
    console.log(`Width ${width}:`, {
      infoWidth: info.width,
      locWidth: loc.width,
      overflow: (loc.x + loc.width) > (info.x + info.width + 1)
    });
  }
}
