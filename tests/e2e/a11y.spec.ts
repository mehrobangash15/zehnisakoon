import AxeBuilder from '@axe-core/playwright';
import { test, expect, ready } from './fixtures';

const PAGES = ['/', '/crisis', '/mood', '/screening', '/games', '/games/breathing', '/games/memory', '/journal', '/learn', '/learn/healthy-sleep', '/women', '/youth', '/directory', '/privacy', '/peaceful', '/peaceful/let-go', '/daily', '/grief/letters'];

for (const p of PAGES) {
  test(`accessibility ${p}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' }); // so reveal animations do not affect contrast checks
    await page.goto(p);
    await ready(page);
    const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    const serious = r.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')
      .map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`);
    expect(serious).toEqual([]);
  });
}

test('keyboard: skip link and visible focus', async ({ page }, info) => {
  test.skip(info.project.name.includes('phone'), 'keyboard on desktop');
  await page.goto('/');
  await ready(page);
  await page.keyboard.press('Tab');
  const skip = page.locator('.skip-link');
  await expect(skip).toBeFocused();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Tab');
  const outline = await page.evaluate(() => getComputedStyle(document.activeElement as Element).outlineStyle);
  expect(outline).not.toBe('none');
});
