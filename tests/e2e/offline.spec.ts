import { test, expect, ready, allRoutes } from './fixtures';
import pkg from '../../package.json';

// The service worker caches the app on the first visit. After that, with no
// network, these pages and features must still work.
test.use({ serviceWorkers: 'allow' });

test('works offline after the first visit', async ({ page, context, problems }, info) => {
  test.skip(!info.project.name.endsWith('phone'), 'phones only');
  test.setTimeout(120_000);
  await page.goto('/');
  await ready(page);
  await page.waitForFunction(async () => {
    const reg = await navigator.serviceWorker.getRegistration();
    return !!reg?.active;
  }, null, { timeout: 60_000 });
  // Wait until the install step has cached the precache list
  await page.waitForFunction(async () => {
    const names = await caches.keys();
    const c = names.find((n) => n.startsWith('zs-app-'));
    if (!c) return false;
    return (await (await caches.open(c)).keys()).length > 300;
  }, null, { timeout: 60_000 });

  // The page must be controlled by the service worker before going offline
  await page.reload();
  await page.waitForFunction(() => !!navigator.serviceWorker.controller, null, { timeout: 30_000 });
  await context.setOffline(true);
  for (const r of ['/', '/games/breathing', '/journal', '/mood', '/crisis', '/learn/healthy-sleep', '/games/memory', '/peaceful', '/peaceful/let-go']) {
    await page.goto(r);
    await expect(page.locator('h1').first(), r).toBeVisible();
  }
  // The offline notice appears
  await expect(page.locator('[role="status"]').filter({ has: page.locator('svg') }).last()).toBeVisible();

  // Mood tracking and the journal work without a network
  await page.goto('/');
  await page.getByTestId('mood-3').click();
  await page.getByTestId('mood-save').click();
  await expect(page.locator('#checkin [role="status"]')).toBeVisible();
  await page.goto('/journal');
  await page.getByTestId('journal-new').click();
  await page.getByTestId('journal-body').fill('written offline');
  await page.getByTestId('journal-save').click();
  await expect(page.getByTestId('journal-entry')).toContainText('written offline');

  // A game works offline (client-side navigation)
  await page.goto('/games/memory');
  await page.getByTestId('memory-start').click();
  await expect(page.getByTestId('memory-card')).toHaveCount(12);

  // Back online: what was written offline is still there
  await context.setOffline(false);
  await page.goto('/journal');
  await expect(page.getByTestId('journal-entry')).toContainText('written offline');

  // While offline, the browser logs each failed network attempt before the
  // service worker answers from its cache. Those messages are expected.
  problems.splice(0, problems.length, ...problems.filter((p) => !/Failed to load resource: net::ERR_(INTERNET_DISCONNECTED|FAILED)/.test(p)));
});

test('every page opens offline, in the chosen language, with the same version', async ({ page, context, lang, problems }, info) => {
  test.skip(info.project.name !== 'pashto-phone' && info.project.name !== 'urdu-phone', 'once per RTL language on a phone');
  test.setTimeout(300_000);
  await page.goto('/');
  await ready(page);
  await page.waitForFunction(async () => {
    const names = await caches.keys();
    const c = names.find((n) => n.startsWith('zs-app-'));
    return !!c && (await (await caches.open(c)).keys()).length > 300;
  }, null, { timeout: 90_000 });
  await page.reload();
  await page.waitForFunction(() => !!navigator.serviceWorker.controller, null, { timeout: 30_000 });
  await context.setOffline(true);
  const label = `v${pkg.version.split('.').slice(0, 2).join('.')}`;
  const bad: string[] = [];
  for (const r of allRoutes()) {
    await page.goto(r);
    await ready(page);
    if (!(await page.locator('h1').first().isVisible())) bad.push(`${r}: no heading`);
    if ((await page.locator('html').getAttribute('lang')) !== lang) bad.push(`${r}: wrong language`);
    const v = await page.getByTestId('app-version').textContent();
    if (!v?.includes(label)) bad.push(`${r}: version ${v}`);
  }
  expect(bad).toEqual([]);
  problems.splice(0, problems.length, ...problems.filter((p) => !/Failed to load resource: net::ERR_(INTERNET_DISCONNECTED|FAILED)/.test(p)));
});
