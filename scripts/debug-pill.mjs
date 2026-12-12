export default async function run(page) {
  await page.setViewportSize({ width: 360, height: 844 });
  await page.waitForTimeout(500);

  const locPill = page.locator('.store-header__info .pill--location');
  const details = await locPill.evaluate(el => {
    const computed = window.getComputedStyle(el);
    return {
      text: el.innerText,
      offsetWidth: el.offsetWidth,
      scrollWidth: el.scrollWidth,
      clientWidth: el.clientWidth,
      whiteSpace: computed.whiteSpace,
      overflow: computed.overflow,
      textOverflow: computed.textOverflow,
      parentWidth: el.parentElement.offsetWidth,
      bodyScrollWidth: document.body.scrollWidth,
      windowWidth: window.innerWidth
    };
  });
  console.log('Location pill details:', details);
}
