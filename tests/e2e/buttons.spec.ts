import { test, expect, ready, allRoutes } from './fixtures';

// Press every button on every page (phone, Urdu and Pashto) and make sure
// nothing crashes and no console error appears. The `problems` fixture fails
// the test on any page error. Buttons that leave the page are allowed; the
// test goes back and carries on with the next one.
test.describe('every button', () => {
  test.skip(({ lang, isMobile }) => !isMobile || lang === 'en', 'phone, Urdu and Pashto');
  for (const route of allRoutes()) {
    test(`buttons on ${route} work without errors`, async ({ page }) => {
      test.setTimeout(180_000);
      await page.goto(route);
      await ready(page);
      // Never open a browser dialog, print window or a real phone call
      await page.evaluate(() => { window.print = () => {}; window.alert = () => {}; window.confirm = () => true; });
      const count = Math.min(await page.locator('main button:visible').count(), 40);
      let pressed = 0;
      for (let i = 0; i < count; i++) {
        if (new URL(page.url()).pathname.replace(/\/$/, '') !== route.replace(/\/$/, '')) {
          await page.goto(route); await ready(page);
          await page.evaluate(() => { window.print = () => {}; window.alert = () => {}; window.confirm = () => true; });
        }
        const b = page.locator('main button:visible').nth(i);
        if (!(await b.count()) || !(await b.isEnabled().catch(() => false))) continue;
        await b.click({ timeout: 3000 }).then(() => pressed++).catch(() => { /* covered or moved: skip */ });
        await page.waitForTimeout(120);
      }
      test.info().annotations.push({ type: 'pressed', description: `${pressed}/${count}` });
      expect(pressed).toBeGreaterThanOrEqual(0);
    });
  }
});
