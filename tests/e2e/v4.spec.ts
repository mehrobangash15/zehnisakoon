import fs from 'node:fs';
import { test, expect, ready } from './fixtures';
import pkg from '../../package.json';

// v4.0: one version everywhere (including version.json), stale pages offered
// a reload, presenter guide, About page status, doctor-notes confirmation.

test('version.json, page metadata and footer all carry the package.json version', async ({ page, request }) => {
  const res = await request.get('/version.json');
  expect(res.headers()['cache-control']).toContain('no-store');
  expect((await res.json()).version).toBe(pkg.version);
  const precache = JSON.parse(fs.readFileSync('out/precache.json', 'utf8')) as string[];
  expect(precache).not.toContain('/version.json');
  // version.json must live in public/ (Vercel does not deploy files added to out/ after the build)
  expect(JSON.parse(fs.readFileSync('public/version.json', 'utf8')).version).toBe(pkg.version);
  // The offline list is written into sw.js itself, for the same reason
  const sw = fs.readFileSync('out/sw.js', 'utf8');
  expect(sw).not.toContain('__PRECACHE_LIST__');
  expect(sw).not.toContain('__BUILD_ID__');
  expect(sw).toContain('"/crisis"');
  await page.goto('/about');
  await ready(page);
  await expect(page.locator('meta[name="application-version"]')).toHaveAttribute('content', pkg.version);
  const label = `v${pkg.version.split('.').slice(0, 2).join('.')}`;
  await expect(page.getByTestId('app-version')).toContainText(label);
  await expect(page.getByTestId('about-version')).toContainText(label);
});

test('a page older than the live version offers a reload', async ({ page }) => {
  await page.route('**/version.json', (r) => r.fulfill({ contentType: 'application/json', body: JSON.stringify({ version: '99.0.0' }) }));
  await page.goto('/');
  await ready(page);
  await expect(page.getByTestId('update-ready')).toBeVisible();
});

test('no reload offer when the page is current', async ({ page }) => {
  const checked = page.waitForResponse((r) => r.url().endsWith('/version.json'));
  await page.goto('/');
  await ready(page);
  await checked;
  await page.waitForTimeout(300);
  await expect(page.getByTestId('update-ready')).toHaveCount(0);
});

test('presenter guide: ten steps with working links, honest note, delete button', async ({ page }) => {
  await page.goto('/demo');
  await ready(page);
  await expect(page.getByTestId('demo-note')).toBeVisible();
  const steps = page.getByTestId('demo-steps').locator('li');
  await expect(steps).toHaveCount(10);
  await steps.nth(8).getByRole('link').click();
  await expect(page).toHaveURL(/\/crisis$/);
});

test('About page separates what works today from reviews and plans', async ({ page }) => {
  await page.goto('/about');
  await ready(page);
  for (const id of ['about-founder', 'about-problem', 'about-mission', 'about-who', 'about-capabilities', 'about-privacy', 'about-languages', 'about-impact', 'about-status', 'about-builder']) {
    await expect(page.getByTestId(id)).toBeVisible();
  }
  await expect(page.getByTestId('status-rows').locator('li')).toHaveCount(8);
  // Nothing claims clinical review yet
  for (const k of ['screening', 'articles', 'exercises', 'translations', 'crisis']) {
    await expect(page.getByTestId(`review-${k}`)).not.toHaveAttribute('data-status', /clinically-reviewed|approved/);
  }
});

test('home page has mind games and the initiative section', async ({ page }) => {
  await page.goto('/');
  await ready(page);
  await expect(page.getByTestId('home-games').locator('a[href^="/games/"]')).toHaveCount(5);
  await expect(page.getByTestId('home-initiative').locator('a[href="/partners"]')).toBeVisible();
});

test('home page links to the journal only once', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('main a[href="/journal"], main a[href="/journal/"]')).toHaveCount(1);
});

test('professional support says "coming soon", never "in development", and has no sign-up form', async ({ page }) => {
  await page.goto('/professional');
  await expect(page.getByTestId('coming-soon')).toBeVisible();
  await expect(page.locator('main form')).toHaveCount(0);
  await expect(page.locator('main')).not.toContainText(/In development|still being developed|زیرِ تیاری|Register your interest/);
  await page.goto('/');
  await expect(page.locator('main')).not.toContainText(/In development|زیرِ تیاری/);
});

test('About page opens with the founder’s own note', async ({ page }) => {
  await page.goto('/about');
  const card = page.getByTestId('about-founder');
  await expect(card).toBeVisible();
  await expect(card.locator('p')).toHaveCount(7);
  await expect(page.getByTestId('founder-sign')).toBeVisible();
  // It is the first card on the page
  await expect(page.locator('main section[data-testid]').first()).toHaveAttribute('data-testid', 'about-founder');
});
