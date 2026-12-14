import { test, expect, ready, Lang } from './fixtures';
import type { Page } from '@playwright/test';

async function chooseLanguage(page: Page, l: Lang) {
  const select = page.locator('#zs-lang-select');
  if (await select.isVisible()) await select.selectOption(l);
  else await page.locator(`header [role="group"] button[lang="${l}"]`).click();
}

const ALL: Lang[] = ['ps', 'ur', 'en'];

test('chosen language stays through navigation, refresh, a new tab and internal links', async ({ page, context, lang }) => {
  const target = ALL.find((l) => l !== lang)!;
  await page.goto('/');
  await ready(page);
  await chooseLanguage(page, target);
  await expect(page.locator('html')).toHaveAttribute('lang', target);

  // Internal link
  await page.locator('a[href="/learn"]:visible').first().click();
  await expect(page).toHaveURL(/\/learn$/);
  await expect(page.locator('html')).toHaveAttribute('lang', target);

  // Refresh
  await page.reload();
  await ready(page);
  await expect(page.locator('html')).toHaveAttribute('lang', target);

  // Closing and reopening = a new tab in the same browser profile
  const again = await context.newPage();
  await again.goto('/games');
  await ready(again);
  await expect(again.locator('html')).toHaveAttribute('lang', target);
  await expect(again.locator('html')).toHaveAttribute('dir', target === 'en' ? 'ltr' : 'rtl');
});

test('saved language is applied before the page appears (no flash of another language)', async ({ page, lang }) => {
  await page.goto('/');
  // Read the language at the very first moment the document is parsed
  await page.addInitScript(() => {
    document.addEventListener('DOMContentLoaded', () => {
      (window as unknown as { __firstLang: string }).__firstLang = document.documentElement.lang;
    });
  });
  await page.reload();
  const first = await page.evaluate(() => (window as unknown as { __firstLang: string }).__firstLang);
  expect(first).toBe(lang);
});

test('every language switch updates the whole page at once', async ({ page }) => {
  await page.goto('/crisis');
  await ready(page);
  for (const l of ALL) {
    await chooseLanguage(page, l);
    await expect(page.locator('html')).toHaveAttribute('lang', l);
    await expect(page.locator('html')).toHaveAttribute('dir', l === 'en' ? 'ltr' : 'rtl');
    const h1 = await page.locator('h1').first().innerText();
    if (l === 'en') expect(h1).toMatch(/[A-Za-z]/);
    else expect(h1).toMatch(/[؀-ۿ]/);
  }
});

test('Urdu and Pashto use their own fonts and RTL arrows point the right way', async ({ page, lang }) => {
  test.skip(lang === 'en');
  await page.goto('/games');
  await ready(page);
  const font = await page.evaluate(() => getComputedStyle(document.body).fontFamily);
  expect(font).toMatch(lang === 'ur' ? /Nastaliq/i : /Naskh/i);
  // The back arrow is flipped in RTL
  const back = page.locator('main a[aria-label]').first();
  const rotated = await back.locator('svg').evaluate((s) => getComputedStyle(s).rotate !== 'none' || getComputedStyle(s).transform !== 'none');
  expect(rotated).toBe(true);
});

test('on a slow connection the page never shows Urdu text when another language was chosen', async ({ page, lang }) => {
  test.skip(lang === 'ur');
  // Hold back every script for 7 s, like a slow mobile connection, so React starts late
  await page.route('**/_next/static/chunks/**', async (route) => {
    await new Promise((r) => setTimeout(r, 7000));
    await route.continue();
  });
  await page.goto('/games', { waitUntil: 'commit' });
  const seen: string[] = [];
  const deadline = Date.now() + 30_000;
  while (Date.now() < deadline) {
    const s = await page.evaluate(() => {
      const pending = document.documentElement.classList.contains('zs-lang-pending');
      const h1 = document.querySelector('main h1');
      return { pending, h1: h1 ? (h1 as HTMLElement).innerText : '' };
    }).catch(() => null);
    if (s && !s.pending && s.h1) {
      seen.push(s.h1);
      const right = lang === 'en' ? /[A-Za-z]/.test(s.h1) : /[ټښګځڅډړږژېۍ]/.test(s.h1) || s.h1 !== 'ذہنی کھیل';
      expect(right, `visible heading "${s.h1}" is not in ${lang}`).toBe(true);
      if (seen.length > 3) break;
    }
    await page.waitForTimeout(200);
  }
  expect(seen.length, 'page became visible').toBeGreaterThan(0);
  await expect(page.locator('html')).toHaveAttribute('lang', lang);
});

test('browser auto-translate is turned off so the chosen language is not changed', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('translate', 'no');
  await expect(page.locator('meta[name="google"]')).toHaveAttribute('content', 'notranslate');
});
