import { test, expect, allRoutes, untranslated, ready } from './fixtures';

// Every page in the build opens, shows a heading, uses the right direction,
// has no horizontal scrolling and no leftover English in Urdu/Pashto.
for (const route of allRoutes()) {
  test(`page ${route}`, async ({ page, lang }) => {
    const res = await page.goto(route);
    expect(res?.status()).toBe(200);
    await ready(page);
    await expect(page.locator('h1').first()).toBeVisible();
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    await expect(page.locator('html')).toHaveAttribute('dir', lang === 'en' ? 'ltr' : 'rtl');
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, 'horizontal scroll').toBeLessThanOrEqual(1);
    if (lang !== 'en') expect(await untranslated(page), 'English text on a non-English page').toEqual([]);
    // Every button and link has a name a screen reader can read
    const unnamed = await page.$$eval('a, button', (els) => els
      .filter((e) => (e as HTMLElement).offsetParent !== null)
      .filter((e) => !(e.getAttribute('aria-label') || e.textContent?.trim() || e.getAttribute('title')))
      .map((e) => e.outerHTML.slice(0, 80)));
    expect(unnamed, 'controls without a name').toEqual([]);
  });
}

test('back and refresh keep the page working', async ({ page }) => {
  await page.goto('/');
  await page.locator('a[href="/games"]:visible').first().click();
  await expect(page).toHaveURL(/\/games$/);
  await page.locator('a[href="/games/memory"]:visible').first().click();
  await expect(page).toHaveURL(/\/games\/memory$/);
  await page.goBack();
  await expect(page).toHaveURL(/\/games$/);
  await page.reload();
  await expect(page.locator('h1')).toBeVisible();
});

test('unknown address shows the not-found page, not a blank screen', async ({ page, problems }) => {
  const res = await page.goto('/this-page-does-not-exist');
  expect(res?.status()).toBe(404);
  await expect(page.locator('h1, h2').first()).toBeVisible();
  // The browser itself logs the 404 for the address; that is expected here
  problems.splice(0, problems.length, ...problems.filter((p) => !p.includes('404')));
});
