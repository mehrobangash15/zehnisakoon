import fs from 'node:fs';
import path from 'node:path';
import { test, expect, ready } from './fixtures';

test('security headers are sent (as configured in vercel.json)', async ({ request }, info) => {
  test.skip(info.project.name !== 'english-phone', 'checked once');
  const res = await request.get('/');
  const h = res.headers();
  expect(h['content-security-policy']).toContain("frame-ancestors 'none'");
  expect(h['content-security-policy']).toContain("object-src 'none'");
  expect(h['x-content-type-options']).toBe('nosniff');
  expect(h['x-frame-options']).toBe('DENY');
  expect(h['referrer-policy']).toBe('no-referrer');
  expect(h['permissions-policy']).toContain('geolocation=()');
  const sw = await request.get('/sw.js');
  expect(sw.headers()['cache-control']).toContain('no-cache');
});

test('no secrets or server keys in the shipped files', async ({}, info) => {
  test.skip(info.project.name !== 'english-phone', 'checked once');
  const bad = /(service_role|sk-[A-Za-z0-9]{20,}|SUPABASE_SERVICE|PRIVATE KEY|api[_-]?key\s*[:=]\s*['"][A-Za-z0-9]{16,})/i;
  const hits: string[] = [];
  const walk = (d: string) => fs.readdirSync(d, { withFileTypes: true }).forEach((e) => {
    const p = path.join(d, e.name);
    if (e.isDirectory()) return walk(p);
    if (/\.(js|html|json|txt)$/.test(e.name) && bad.test(fs.readFileSync(p, 'utf8'))) hits.push(p);
  });
  walk(path.join(process.cwd(), 'out'));
  expect(hits).toEqual([]);
});

test('the app never contacts another server while in use', async ({ page }) => {
  const external: string[] = [];
  page.on('request', (r) => { const u = new URL(r.url()); if (u.hostname !== 'localhost') external.push(r.url()); });
  for (const p of ['/', '/journal', '/mood', '/games/puzzle', '/learn/healthy-sleep', '/crisis']) {
    await page.goto(p);
    await ready(page);
  }
  await page.goto('/journal');
  await page.getByTestId('journal-new').click();
  await page.getByTestId('journal-body').fill('private words');
  await page.getByTestId('journal-save').click();
  expect(external).toEqual([]);
});

test('personal data never appears in the address bar', async ({ page }) => {
  await page.goto('/journal');
  await page.getByTestId('journal-new').click();
  await page.getByTestId('journal-body').fill('nobody should see this');
  await page.getByTestId('journal-save').click();
  expect(page.url()).not.toContain('nobody');
  await page.goto('/grief/letters');
  await page.getByTestId('letter-new').click();
  await page.getByTestId('letter-body').fill('nobody letter');
  expect(page.url()).not.toContain('nobody');
});

test('text typed by the user is shown as text, never run as code', async ({ page }) => {
  await page.goto('/journal');
  await page.getByTestId('journal-new').click();
  await page.getByTestId('journal-body').fill('<img src=x onerror="window.__xss=1"><script>window.__xss=1</script>');
  await page.getByTestId('journal-save').click();
  await expect(page.getByTestId('journal-entry')).toContainText('<img src=x');
  expect(await page.evaluate(() => (window as unknown as { __xss?: number }).__xss)).toBeUndefined();
});
