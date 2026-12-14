import { test, expect, ready } from './fixtures';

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
  for (const r of ['/', '/games/breathing', '/journal', '/mood', '/crisis', '/learn/healthy-sleep', '/games/memory', '/peaceful']) {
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
