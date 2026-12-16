import { test, expect, ready, allRoutes } from './fixtures';
import type { Page } from '@playwright/test';

// Pashto pages should not show Urdu spelling. These letters are Urdu-only
// (Pashto writes ه ي ټ ډ ړ instead): ہ ۂ ھ ے ۓ ں ٹ ڈ ڑ.
// Allowed: the brand name ذہنی سکون and anything inside lang="ur" (the
// "اردو" language button, the Urdu brand line).
const URDU_ONLY = /[ہۂھےۓںٹڈڑ]/;

async function urduWords(page: Page): Promise<string[]> {
  return page.evaluate((src) => {
    const re = new RegExp(src);
    const found = new Set<string>();
    const add = (text: string, prefix = '') => {
      for (const w of text.split(/\s+/)) if (re.test(w) && !w.includes('ذہنی')) found.add(prefix + w);
    };
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let n: Node | null;
    while ((n = walker.nextNode())) {
      const el = n.parentElement;
      if (!el || el.closest('script,style,[lang="ur"],[lang="en"]')) continue;
      add(n.textContent || '');
    }
    for (const el of document.querySelectorAll('[aria-label],[placeholder],[title],[alt]')) {
      if (el.closest('[lang="ur"]')) continue;
      for (const a of ['aria-label', 'placeholder', 'title', 'alt']) add(el.getAttribute(a) || '', `[${a}] `);
    }
    return [...found];
  }, URDU_ONLY.source);
}

test.describe('Pashto spelling', () => {
  test.skip(({ lang }) => lang !== 'ps', 'Pashto project only');

  for (const route of allRoutes()) {
    test(`no Urdu-only letters on ${route}`, async ({ page }) => {
      await page.goto(route);
      await ready(page);
      expect(await urduWords(page)).toEqual([]);
    });
  }

  test('directory listings for every district are in Pashto', async ({ page }) => {
    await page.goto('/directory');
    await ready(page);
    const select = page.getByTestId('district-select');
    const ids = await select.locator('option').evaluateAll((os) => os.map((o) => (o as HTMLOptionElement).value).filter(Boolean));
    expect(ids.length).toBeGreaterThan(20);
    const bad: string[] = [];
    for (const id of ids) {
      await select.selectOption(id);
      for (const w of await urduWords(page)) bad.push(`${id}: ${w}`);
    }
    expect(bad).toEqual([]);
  });
});
