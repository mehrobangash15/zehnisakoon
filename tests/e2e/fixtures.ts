import { test as base, expect, Page } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

export type Lang = 'ur' | 'ps' | 'en';
export type T = { ps: string; ur: string; en: string };

/** Every page in the static build, as a URL path. */
export function allRoutes(): string[] {
  const out = path.join(process.cwd(), 'out');
  const walk = (d: string): string[] => fs.readdirSync(d, { withFileTypes: true })
    .flatMap((e) => (e.isDirectory() ? (e.name.startsWith('_') ? [] : walk(path.join(d, e.name))) : [path.join(d, e.name)]));
  return walk(out)
    .filter((f) => f.endsWith('.html'))
    .map((f) => '/' + path.relative(out, f).split(path.sep).join('/').replace(/\.html$/, ''))
    .map((r) => (r === '/index' ? '/' : r))
    .filter((r) => !/^\/(404|_not-found)/.test(r))
    .sort();
}

type Fixtures = { lang: Lang; pick: (t: T) => string; problems: string[] };

export const test = base.extend<Fixtures>({
  lang: ['ur', { option: true }],
  pick: async ({ lang }, use) => { await use((t: T) => t[lang]); },
  // Collect console errors and page crashes; every test fails if any appear
  problems: [async ({ page }, use) => {
    const list: string[] = [];
    page.on('pageerror', (e) => list.push(`pageerror: ${e.message}`));
    page.on('console', (m) => { if (m.type() === 'error') list.push(`console: ${m.text()}`); });
    await use(list);
    expect(list, 'console errors or crashes').toEqual([]);
  }, { auto: true }],
  page: async ({ page, lang }, use) => {
    // Set the language once per browser context (as if the user chose it earlier)
    await page.addInitScript((l) => { try { if (!localStorage.getItem('zs-lang')) localStorage.setItem('zs-lang', l); } catch { /* ignore */ } }, lang);
    await use(page);
  },
});

export { expect };

/** Text nodes in Latin script with no Urdu/Pashto letters, outside elements marked lang="en". */
export async function untranslated(page: Page): Promise<string[]> {
  return page.evaluate(() => {
    const found = new Set<string>();
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let n: Node | null;
    while ((n = walker.nextNode())) {
      const el = n.parentElement;
      if (!el || el.closest('script,style,[lang="en"],[data-allow-en]')) continue;
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden') continue;
      const t = (n.textContent || '').trim();
      if (/[A-Za-z]{3,}/.test(t) && !/[؀-ۿ]/.test(t)) found.add(t.slice(0, 80));
    }
    for (const el of document.querySelectorAll('[aria-label],[placeholder],[title],[alt]')) {
      if (el.closest('[lang="en"]')) continue;
      for (const a of ['aria-label', 'placeholder', 'title', 'alt']) {
        const v = el.getAttribute(a);
        if (v && /[A-Za-z]{3,}/.test(v) && !/[؀-ۿ]/.test(v)) found.add(`[${a}] ${v.slice(0, 60)}`);
      }
    }
    return [...found];
  });
}

/** Wait for the app to finish applying the saved language. */
export async function ready(page: Page) {
  await page.waitForFunction(() => !document.documentElement.classList.contains('zs-lang-pending'));
}
