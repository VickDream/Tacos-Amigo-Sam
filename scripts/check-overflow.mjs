const widths = [320, 360, 375, 390, 414, 768, 1024];

for (const w of widths) {
  window.resizeTo(w, 800);
  // check scrollWidth vs innerWidth
  const docWidth = document.documentElement.scrollWidth;
  const bodyWidth = document.body.scrollWidth;
  const innerWidth = window.innerWidth;

  // Find all elements wider than innerWidth
  const overflowingElements = [];
  document.querySelectorAll('*').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.right > innerWidth + 1 || rect.width > innerWidth + 1) {
      overflowingElements.push({
        tag: el.tagName,
        className: el.className,
        rectWidth: Math.round(rect.width),
        scrollWidth: el.scrollWidth,
        right: Math.round(rect.right)
      });
    }
  });

  console.log(`Viewport ${w}px: docWidth=${docWidth}, bodyWidth=${bodyWidth}, overflowingCount=${overflowingElements.length}`);
  if (overflowingElements.length > 0) {
    console.log(`  Top overflowing elements at ${w}px:`, overflowingElements.slice(0, 5));
  }
}
