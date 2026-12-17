import { test, expect, ready, untranslated } from './fixtures';
import { FEELINGS, LEVELS, needsSafetyQuestion, remedyFor } from '../../src/data/helper';

// The guided helper on the home page: feeling -> strength -> (safety) -> one remedy.

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await ready(page);
});

test('hero button jumps to the helper', async ({ page }) => {
  await page.getByTestId('hero-helper').click();
  await expect(page).toHaveURL(/#helper$/);
  await expect(page.getByTestId('guided-helper')).toBeInViewport();
});

test('two taps lead to one remedy whose link works', async ({ page }) => {
  await page.getByTestId('feel-stressed').click();
  await page.getByTestId('level-mild').click();
  await expect(page.getByTestId('helper-result')).toBeVisible();
  await expect(page.getByTestId('helper-alt')).toHaveCount(2);
  await page.getByTestId('helper-start').click();
  await expect(page).toHaveURL(/\/games\/breathing\/?$/);
});

test('exercise remedies open the right exercise directly', async ({ page }) => {
  await page.getByTestId('feel-anxious').click();
  await page.getByTestId('level-strong').click();
  await page.getByTestId('helper-start').click();
  await expect(page).toHaveURL(/\/exercises\/?#grounding$/);
  await expect(page.getByTestId('ground-start')).toBeVisible();
});

test('safety question: "yes" goes to crisis help, "no" to the remedy', async ({ page }) => {
  await page.getByTestId('feel-sad').click();
  await page.getByTestId('level-mild').click();
  await page.getByTestId('helper-safety-yes').click();
  await expect(page.getByTestId('helper-crisis')).toBeVisible();
  await expect(page.getByTestId('helper-call-1122')).toHaveAttribute('href', 'tel:1122');
  await expect(page.getByTestId('helper-crisis-link')).toHaveAttribute('href', '/crisis');

  await page.getByTestId('helper-restart').click();
  await page.getByTestId('feel-sad').click();
  await page.getByTestId('level-mild').click();
  await page.getByTestId('helper-safety-no').click();
  await expect(page.getByTestId('helper-result')).toBeVisible();
});

test('"very strong" always asks the safety question and suggests talking', async ({ page }) => {
  await page.getByTestId('feel-anxious').click();
  await page.getByTestId('level-very').click();
  await expect(page.getByTestId('helper-safety-no')).toBeVisible();
  await page.getByTestId('helper-safety-no').click();
  await expect(page.getByTestId('helper-talk-note')).toBeVisible();
});

test('"I don\'t feel safe" goes straight to crisis help', async ({ page }) => {
  await page.getByTestId('feel-unsafe').click();
  await expect(page.getByTestId('helper-crisis')).toBeVisible();
});

for (const phrase of ['I want to kill myself', 'khudkushi', 'میں خودکشی کرنا چاہتا ہوں', 'ځان وژنه غواړم']) {
  test(`typed crisis words go to crisis help: ${phrase}`, async ({ page }) => {
    await page.locator('#helper-text').fill(phrase);
    await page.getByTestId('helper-go').click();
    await expect(page.getByTestId('helper-crisis')).toBeVisible();
  });
}

test('typed words route to a feeling, or ask which one', async ({ page }) => {
  await page.locator('#helper-text').fill('neend nahi aati');
  await page.getByTestId('helper-go').click();
  await expect(page.getByTestId('level-mild')).toBeVisible();

  await page.getByTestId('helper-back').click();
  await page.locator('#helper-text').fill('exams and family pressure');
  await page.getByTestId('helper-go').click();
  await expect(page.getByTestId('feel-exams')).toBeVisible();
  await expect(page.getByTestId('feel-family')).toBeVisible();

  await page.getByTestId('helper-back').click();
  await page.locator('#helper-text').fill('qwerty');
  await page.getByTestId('helper-go').click();
  await expect(page.getByTestId('helper-nomatch')).toBeVisible();
});

test('nothing typed is saved or sent', async ({ page }) => {
  const requests: string[] = [];
  page.on('request', (r) => requests.push(r.url()));
  const before = await page.evaluate(() => JSON.stringify(Object.entries(localStorage).sort()));
  await page.locator('#helper-text').fill('secret words about my exam');
  await page.getByTestId('helper-go').click();
  await page.getByTestId('level-mild').click();
  await expect(page.getByTestId('helper-result')).toBeVisible();
  const after = await page.evaluate(() => JSON.stringify(Object.entries(localStorage).sort()));
  expect(after).toBe(before);
  expect(requests.filter((u) => u.includes('secret'))).toEqual([]);
});

test('helper text is translated', async ({ page, lang }) => {
  test.skip(lang === 'en', 'English is the source language');
  const bad = (await untranslated(page)).filter((t) => /feel|tap|help|words|type/i.test(t));
  expect(bad).toEqual([]);
  await page.getByTestId('feel-grief').click();
  await page.getByTestId('level-strong').click();
  await page.getByTestId('helper-safety-no').click();
  expect((await untranslated(page)).filter((t) => /try|start|grief|letter|talk/i.test(t))).toEqual([]);
});

// Every route the rules can produce must be a real page in the build
test('every remedy points at a page that exists', async ({ request }) => {
  const hrefs = new Set<string>();
  for (const f of FEELINGS) {
    for (const l of LEVELS) hrefs.add(remedyFor(f, l.id).href);
    f.alts.forEach((a) => hrefs.add(a.href));
    expect(needsSafetyQuestion(f.id, 'very')).toBe(true);
  }
  for (const h of hrefs) {
    const res = await request.get(h.split('#')[0]);
    expect(res.status(), h).toBe(200);
  }
});
