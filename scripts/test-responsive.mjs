export default async function (page) {
  const widths = [320, 360, 375, 390, 414, 768, 1024];
  const results = {};

  for (const w of widths) {
    await page.setViewportSize({ width: w, height: 800 });
    await page.waitForTimeout(100);

    const data = await page.evaluate((width) => {
      const scrollW = document.documentElement.scrollWidth;
      const bodyScrollW = document.body.scrollWidth;
      const overflows = [];

      document.querySelectorAll('*').forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.right > width + 0.5 || rect.width > width + 0.5) {
          overflows.push({
            tag: el.tagName,
            className: typeof el.className === 'string' ? el.className : '',
            width: Math.round(rect.width),
            right: Math.round(rect.right),
            text: (el.innerText || '').slice(0, 30)
          });
        }
      });

      return {
        docScrollWidth: scrollW,
        bodyScrollWidth: bodyScrollW,
        hasHorizontalScroll: scrollW > width,
        overflowCount: overflows.length,
        overflows: overflows.slice(0, 5)
      };
    }, w);

    results[w] = data;
  }

  return results;
}
