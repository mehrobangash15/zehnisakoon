import { test, expect, allRoutes } from './fixtures';
import { HELPLINES } from '../../src/data/helplines';
import { SERVICES } from '../../src/data/directory';

// Run once (English, phone): every internal link on every page points to a page that exists.
test('no broken internal links', async ({ page, request }, info) => {
  test.skip(info.project.name !== 'english-phone', 'checked once');
  test.setTimeout(240_000);
  const hrefs = new Set<string>();
  for (const r of allRoutes()) {
    await page.goto(r);
    for (const h of await page.$$eval('a[href]', (as) => as.map((a) => a.getAttribute('href') || ''))) {
      if (h.startsWith('/') && !h.startsWith('//')) hrefs.add(h.split('#')[0] || '/');
      expect(h, `empty or placeholder link on ${r}`).not.toMatch(/^(#|javascript:)?$/);
    }
  }
  const broken: string[] = [];
  for (const h of hrefs) {
    const res = await request.get(h);
    if (res.status() !== 200) broken.push(`${h} → ${res.status()}`);
  }
  expect(broken).toEqual([]);
});

test('phone links dial real numbers only', async ({ page }, info) => {
  test.skip(info.project.name !== 'english-phone', 'checked once');
  // Only numbers from the verified lists (src/data/helplines.ts, src/data/directory.ts)
  const allowed = [...HELPLINES.map((h) => h.dial), ...SERVICES.filter((s) => s.phone).map((s) => s.phone!.replace(/\s/g, ''))];
  const seen = new Set<string>();
  for (const r of ['/', '/crisis', '/women', '/youth', '/directory', '/screening', '/kp']) {
    await page.goto(r);
    for (const h of await page.$$eval('a[href^="tel:"]', (as) => as.map((a) => a.getAttribute('href')!))) seen.add(h.slice(4));
  }
  const unknown = [...seen].filter((n) => !allowed.includes(n));
  expect(unknown, 'tel: links not in the verified list').toEqual([]);
  expect(seen.has('1122')).toBe(true);
});
