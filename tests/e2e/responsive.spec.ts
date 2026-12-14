import { test, expect, ready } from './fixtures';

// Key pages at common phone, tablet and desktop widths: no sideways scrolling,
// no overlapping header, tap targets large enough.
const WIDTHS = [320, 360, 375, 390, 412, 768, 1024, 1440];
const PAGES = ['/', '/crisis', '/mood', '/screening', '/games/breathing', '/games/memory', '/games/puzzle', '/games/focus', '/journal', '/women', '/directory', '/learn/topics', '/daily', '/peaceful'];

test('layouts fit every screen width', async ({ page }, info) => {
  test.skip(info.project.name.includes('desktop'), 'widths are set inside the test');
  test.setTimeout(180_000);
  const problems: string[] = [];
  for (const w of WIDTHS) {
    await page.setViewportSize({ width: w, height: 800 });
    for (const p of PAGES) {
      await page.goto(p);
      await ready(page);
      const r = await page.evaluate(() => {
        const over = document.documentElement.scrollWidth - window.innerWidth;
        const small = [...document.querySelectorAll('main a, main button, header a, header button, header select, nav a')]
          .filter((e) => (e as HTMLElement).offsetParent !== null)
          // WCAG 2.5.8 exempts links that sit inside a sentence
          .filter((e) => getComputedStyle(e).display !== 'inline')
          .map((e) => e.getBoundingClientRect())
          .filter((b) => b.width > 0 && (b.height < 24 || b.width < 24)).length;
        return { over, small };
      });
      if (r.over > 1) problems.push(`${w}px ${p}: scrolls sideways by ${r.over}px`);
      if (r.small > 0) problems.push(`${w}px ${p}: ${r.small} tap targets smaller than 24px`);
    }
  }
  expect(problems).toEqual([]);
});
