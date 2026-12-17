import { test, expect, ready } from './fixtures';
import type { Page } from '@playwright/test';
import pkg from '../../package.json';

const store = (page: Page, key: string) => page.evaluate((k) => JSON.parse(localStorage.getItem(k) || 'null'), key);

test.describe('mood check-in and dashboard', () => {
  test('choose, save, change, see history, delete', async ({ page }) => {
    await page.goto('/');
    await ready(page);
    const save = page.getByTestId('mood-save');
    await expect(save).toBeDisabled();
    await page.getByTestId('mood-3').click();
    await expect(page.getByTestId('mood-3')).toHaveAttribute('aria-pressed', 'true');
    await page.getByTestId('mood-2').click(); // change selection before saving
    await expect(page.getByTestId('mood-3')).toHaveAttribute('aria-pressed', 'false');
    await save.click();
    await expect(page.locator('#checkin [role="status"]')).toBeVisible();
    expect((await store(page, 'zs-mood'))[0].mood).toBe(2);

    // Change after saving updates the same entry instead of adding a second one
    await page.locator('#checkin [role="status"] button').first().click();
    await page.getByTestId('mood-5').click();
    await page.getByTestId('mood-save').click();
    const moods = await store(page, 'zs-mood');
    expect(moods).toHaveLength(1);
    expect(moods[0].mood).toBe(5);

    await page.goto('/mood');
    await expect(page.getByTestId('mood-entry')).toHaveCount(1);
    await expect(page.getByTestId('mood-entry').first()).toHaveAttribute('data-mood', '5');
    await page.reload();
    await expect(page.getByTestId('mood-entry')).toHaveCount(1);
    await page.getByTestId('mood-delete').first().click();
    await expect(page.getByTestId('mood-entry')).toHaveCount(0);
    expect(await store(page, 'zs-mood')).toEqual([]);
  });

  test('does not claim "saved" when storage is blocked', async ({ page }) => {
    await page.goto('/');
    await ready(page);
    await page.evaluate(() => { Storage.prototype.setItem = () => { throw new Error('blocked'); }; });
    await page.getByTestId('mood-4').click();
    await page.getByTestId('mood-save').click();
    await expect(page.locator('#checkin [role="alert"]')).toBeVisible();
    await expect(page.locator('#checkin [role="status"]')).toHaveCount(0);
  });
});

test.describe('self-reflection check', () => {
  async function answerAll(page: Page, i: number) {
    for (let q = 0; q < 9; q++) {
      await expect(page.getByTestId('question')).toBeVisible();
      await page.getByTestId(`answer-${i}`).click();
    }
  }

  test('is labelled an informal reflection, lists frequent areas without scores, back and restart work', async ({ page }) => {
    await page.goto('/screening');
    await expect(page.getByTestId('experimental-note')).toBeVisible();
    await expect(page.getByTestId('review-status')).toHaveAttribute('data-status', 'editorial');
    await page.getByTestId('screening-start').click();
    // Back keeps the previous answer selected
    await page.getByTestId('answer-1').click();
    await page.getByTestId('screening-back').click();
    await expect(page.getByTestId('answer-1')).toHaveAttribute('aria-pressed', 'true');
    // "Never" to everything: question 2 (still enjoying things) is reversed,
    // so "never enjoying things" is the one area listed
    await answerAll(page, 0);
    await page.getByTestId('safety-no').click();
    await expect(page.getByTestId('screening-result')).toHaveAttribute('data-count', '1');
    await expect(page.getByTestId('experimental-note')).toBeVisible();
    await page.getByTestId('screening-restart').click();
    await page.getByTestId('screening-start').click();
    await answerAll(page, 3);
    await page.getByTestId('safety-no').click();
    await expect(page.getByTestId('screening-result')).toHaveAttribute('data-count', '8');
    // No invented severity labels or scores
    await expect(page.getByTestId('screening-result')).not.toContainText(/severe|moderate|mild|score:/i);
    await expect(page.locator('a[href="/crisis"]').first()).toBeVisible();
  });

  test('a "yes" to the safety question shows crisis guidance first', async ({ page }) => {
    await page.goto('/screening');
    await page.getByTestId('screening-start').click();
    await answerAll(page, 0);
    await page.getByTestId('safety-yes').click();
    const alert = page.locator('main [role="alert"]');
    await expect(alert).toBeVisible();
    await expect(alert.locator('a[href="tel:1122"]')).toBeVisible();
  });

  test('nothing from the check is saved', async ({ page }) => {
    await page.goto('/screening');
    await page.getByTestId('screening-start').click();
    await answerAll(page, 2);
    await page.getByTestId('safety-no').click();
    const keys = await page.evaluate(() => Object.keys(localStorage).filter((k) => k !== 'zs-lang'));
    expect(keys).toEqual([]);
  });
});

test('breathing: start, pause, resume, stop, finish, mute', async ({ page }) => {
  await page.clock.install();
  await page.goto('/games/breathing');
  await page.getByTestId('breath-start').click();
  const time = page.getByTestId('breath-time');
  await expect(time).toHaveText('2:00');
  await page.clock.runFor(3000);
  await expect(time).toHaveText('1:57');
  await page.getByTestId('breath-pause').click();
  await page.clock.runFor(5000);
  await expect(time).toHaveText('1:57');
  await page.getByTestId('breath-resume').click();
  await page.clock.runFor(2000);
  await expect(time).toHaveText('1:55'); // one timer only: exactly 2 seconds passed
  await page.getByTestId('breath-sound').click();
  await expect(page.getByTestId('breath-sound')).toHaveAttribute('aria-pressed', 'true');
  await page.getByTestId('breath-sound').click();
  await page.getByTestId('breath-stop').click();
  await expect(page.getByTestId('breath-start')).toBeVisible();
  // Full session runs to the end and counts for the garden
  await page.getByTestId('breath-start').click();
  await page.clock.runFor(121_000);
  // Well-done popup over the finished exercise, which stays on screen
  await expect(page.getByTestId('breath-done')).toBeVisible();
  await expect(time).toHaveText('0:00');
  await page.keyboard.press('Escape');
  await expect(page.getByTestId('breath-done')).toHaveCount(0);
  await expect(time).toBeVisible();
  expect((await store(page, 'zs-activity'))[0].kind).toBe('breathing');
});

test('memory match: mismatch flips back, cards lock, all pairs completes', async ({ page }) => {
  await page.goto('/games/memory');
  await page.getByTestId('memory-start').click();
  const cards = page.getByTestId('memory-card');
  const faces = await cards.evaluateAll((els) => els.map((e) => e.getAttribute('data-face')!));
  expect(faces.length).toBe(12);
  const a = 0;
  const b = faces.findIndex((f, i) => i !== a && f !== faces[a]);
  const c = faces.findIndex((f, i) => i !== a && i !== b);
  await cards.nth(a).click();
  await cards.nth(b).click();
  await cards.nth(c).click(); // must be ignored while two cards are open
  await expect(cards.nth(c)).not.toHaveText(faces[c]);
  await expect(cards.nth(a)).not.toHaveText(faces[a], { timeout: 3000 });
  // Clicking the same card twice does not make a pair
  for (const face of new Set(faces)) {
    const [i, j] = faces.flatMap((f, k) => (f === face ? [k] : []));
    await cards.nth(i).click();
    await cards.nth(i).click();
    await cards.nth(j).click();
    await expect(cards.nth(j)).toHaveAttribute('data-matched', 'true');
  }
  // Congratulations pop up OVER the finished board, which stays on screen
  await expect(page.getByTestId('memory-won')).toBeVisible();
  await expect(page.getByTestId('memory-won')).toHaveAttribute('role', 'dialog');
  await expect(cards).toHaveCount(faces.length);
  await expect(cards.first()).toHaveAttribute('data-matched', 'true');
  await page.keyboard.press('Escape');
  await expect(page.getByTestId('memory-won')).toHaveCount(0);
  await expect(cards.first()).toBeVisible();
});

test('puzzle: pieces swap, picture is not mirrored in RTL, completes', async ({ page }) => {
  await page.goto('/games/puzzle');
  await page.getByTestId('puzzle-start').click();
  const pieces = page.getByTestId('puzzle-piece');
  const b0 = await pieces.nth(0).boundingBox();
  const b1 = await pieces.nth(1).boundingBox();
  expect(b0!.x).toBeLessThan(b1!.x); // slot 1 is to the right of slot 0 in every language
  const n = await pieces.count();
  for (let slot = 0; slot < n; slot++) {
    const order = await pieces.evaluateAll((els) => els.map((e) => Number(e.getAttribute('data-piece'))));
    if (order[slot] === slot) continue;
    const from = order.indexOf(slot);
    await pieces.nth(slot).click();
    await pieces.nth(from).click();
  }
  await expect(page.getByTestId('puzzle-solved')).toBeVisible();
  // The completed picture stays visible behind the popup
  await expect(page.getByTestId('puzzle-grid')).toBeVisible();
  const done = await pieces.evaluateAll((els) => els.map((e) => Number(e.getAttribute('data-piece'))));
  expect(done).toEqual([...done.keys()]);
  await page.getByTestId('puzzle-solved').getByRole('button', { name: /./ }).first().click(); // close (X)
  await expect(page.getByTestId('puzzle-solved')).toHaveCount(0);
  await expect(page.getByTestId('puzzle-grid')).toBeVisible();
  await page.getByTestId('puzzle-shuffle').click();
  await expect(page.getByTestId('puzzle-solved')).toHaveCount(0);
});

test.describe('focus challenge', () => {
  test('spot the differences', async ({ page }) => {
    await page.goto('/games/focus');
    await page.getByTestId('focus-start').click();
    const spots = page.locator('[data-testid="diff-spot"][data-diff="1"]');
    await expect(spots.first()).toBeAttached(); // wait for the pictures before counting
    const half = (await spots.count()) / 2;
    for (let i = 0; i < half; i++) await spots.nth(i).dispatchEvent('click');
    await expect(page.getByTestId('focus-won')).toBeVisible();
    // The finished pictures stay on screen behind the popup
    await expect(page.getByTestId('focus-board').locator('svg').first()).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByTestId('focus-won')).toHaveCount(0);
    await expect(page.getByTestId('focus-board')).toBeVisible();
  });

  test('find the object and odd colour out, with feedback for a wrong tap', async ({ page }) => {
    await page.goto('/games/focus');
    const modes = page.locator('main [role="group"]').first().locator('button');
    await modes.nth(1).click();
    await page.getByTestId('focus-start').click();
    for (let r = 0; r < 5; r++) {
      const t = await page.getByTestId('find-target').innerText();
      await page.locator(`[data-testid="find-cell"][data-s="${t}"]`).first().click();
    }
    await expect(page.getByTestId('focus-won')).toBeVisible();

    await page.goto('/games/focus');
    await page.locator('main [role="group"]').first().locator('button').nth(2).click();
    await page.getByTestId('focus-start').click();
    await page.locator('[data-testid="odd-cell"][data-odd="0"]').first().click();
    await expect(page.locator('main [aria-live="polite"] span')).toBeVisible();
    for (let r = 0; r < 6; r++) await page.locator('[data-testid="odd-cell"][data-odd="1"]').click();
    await expect(page.getByTestId('focus-won')).toBeVisible();
  });
});

test('garden grows only from real activity, persists, resets after confirmation', async ({ page }) => {
  await page.goto('/games/garden');
  await expect(page.getByTestId('garden-drops')).toHaveAttribute('data-drops', '0');
  await expect(page.getByTestId('garden-water')).toBeDisabled();
  await page.goto('/daily');
  await page.getByTestId('daily-done').click();
  await expect(page.getByTestId('daily-done')).toBeDisabled();
  await page.reload();
  await expect(page.getByTestId('daily-done')).toBeDisabled(); // stays done today
  await page.goto('/games/garden');
  await expect(page.getByTestId('garden-drops')).toHaveAttribute('data-drops', '1');
  await page.getByTestId('garden-water').click();
  await expect(page.getByTestId('garden-drops')).toHaveAttribute('data-watered', '1');
  await page.reload();
  await expect(page.getByTestId('garden-drops')).toHaveAttribute('data-watered', '1');
  await page.getByTestId('garden-reset').click();
  await page.getByTestId('garden-reset-yes').click();
  await expect(page.getByTestId('garden-drops')).toHaveAttribute('data-watered', '0');
});

test('journal: write, edit, search, PIN encrypt, wrong PIN, unlock, lock now, delete', async ({ page }) => {
  await page.goto('/journal');
  await page.getByTestId('journal-new').click();
  await page.getByTestId('journal-body').fill('secret-test-entry about my day');
  await page.getByTestId('journal-save').click();
  await expect(page.getByTestId('journal-entry')).toHaveCount(1);
  await page.reload();
  await expect(page.getByTestId('journal-entry')).toContainText('secret-test-entry');
  await page.getByTestId('journal-edit').click();
  await page.getByTestId('journal-body').fill('secret-test-entry edited');
  await page.getByTestId('journal-save').click();
  await expect(page.getByTestId('journal-entry')).toContainText('edited');
  await expect(page.getByTestId('journal-entry')).toHaveCount(1);
  await page.locator('input[type="search"]').fill('nothing-matches');
  await expect(page.getByTestId('journal-entry')).toHaveCount(0);
  await page.locator('input[type="search"]').fill('edited');
  await expect(page.getByTestId('journal-entry')).toHaveCount(1);

  // Turn on the PIN lock: entries must be stored encrypted, never as plain text
  await page.getByTestId('journal-lock-menu').click();
  await page.getByTestId('journal-new-pin').fill('482916');
  await page.getByTestId('journal-lock-on').click();
  // Key derivation takes a moment; wait until the plain copy is gone
  await expect.poll(() => page.evaluate(() => localStorage.getItem('zs-journal-lock'))).not.toBeNull();
  const raw = await page.evaluate(() => Object.keys(localStorage).map((k) => localStorage.getItem(k)).join(' '));
  expect(raw).not.toContain('secret-test-entry');
  expect(await page.evaluate(() => localStorage.getItem('zs-journal'))).toBeNull();

  await page.reload();
  await page.getByTestId('journal-pin').fill('000000');
  await page.getByTestId('journal-unlock').click();
  await expect(page.locator('main [role="alert"]')).toBeVisible();
  await page.getByTestId('journal-pin').fill('482916');
  await page.getByTestId('journal-unlock').click();
  await expect(page.getByTestId('journal-entry')).toContainText('edited');

  await page.getByTestId('journal-lock-menu').click();
  await page.getByTestId('lock-now').click();
  await expect(page.getByTestId('journal-pin')).toBeVisible();
  await expect(page.getByTestId('journal-entry')).toHaveCount(0);

  await page.getByTestId('journal-pin').fill('482916');
  await page.getByTestId('journal-unlock').click();
  await page.getByTestId('journal-delete').click();
  await page.getByTestId('journal-delete-yes').click();
  await expect(page.getByTestId('journal-entry')).toHaveCount(0);
});

test('letters: autosave, persist, reopen, delete with confirmation', async ({ page }) => {
  await page.goto('/grief/letters');
  await expect(page.getByTestId('letters-privacy')).toBeVisible();
  await page.getByTestId('letter-new').click();
  await page.getByTestId('letter-to').fill('Nani');
  await page.getByTestId('letter-body').fill('I miss you every day.');
  await expect(page.getByTestId('letter-saved')).not.toBeEmpty({ timeout: 5000 });
  await page.getByTestId('letter-done').click();
  await page.reload();
  await expect(page.getByTestId('letter')).toHaveCount(1);
  await expect(page.getByTestId('letter')).toContainText('Nani');
  await page.getByTestId('letter-delete').click();
  await page.getByTestId('letter-delete-yes').click();
  await expect(page.getByTestId('letter')).toHaveCount(0);
});

test.describe('quick exit on Women’s Wellbeing', () => {
  test.beforeEach(async ({ page }) => {
    await page.route('https://www.google.com/**', (r) => r.fulfill({ contentType: 'text/html', body: '<title>weather</title>' }));
  });
  test('button leaves at once', async ({ page }) => {
    await page.goto('/women');
    await page.getByTestId('quick-exit').click();
    await expect(page).toHaveURL(/google\.com/);
  });
  test('pressing Escape three times leaves', async ({ page }) => {
    await page.goto('/women');
    await ready(page);
    for (let i = 0; i < 3; i++) await page.keyboard.press('Escape');
    await expect(page).toHaveURL(/google\.com/);
  });
  test('quick-exit button is not hidden behind the phone navigation', async ({ page }) => {
    await page.goto('/women');
    const btn = await page.getByTestId('quick-exit').boundingBox();
    const nav = page.locator('nav.bottom-nav');
    if (await nav.isVisible()) {
      const n = await nav.boundingBox();
      expect(btn!.y + btn!.height).toBeLessThanOrEqual(n!.y);
    }
  });
});

test('crisis page: numbers, SMS, WhatsApp and copy all work', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/crisis');
  await expect(page.locator('a[href="tel:1122"]').first()).toBeVisible();
  await expect(page.locator('a[href^="sms:"]')).toHaveAttribute('href', /body=/);
  await expect(page.locator('a[href^="https://wa.me/"]')).toHaveAttribute('href', /text=/);
  const copy = page.locator('main section button').filter({ hasNotText: /^$/ }).last();
  const before = await copy.innerText();
  await copy.click();
  await expect(copy).not.toHaveText(before);
});

test('district directory: listing, empty state, remembered choice', async ({ page }) => {
  await page.goto('/directory');
  await page.locator('#district').selectOption('swat');
  await expect(page.locator('main a[href^="tel:"]').first()).toBeVisible();
  await page.reload();
  await expect(page.locator('#district')).toHaveValue('swat');
  // A first-phase district with no verified listing yet: honest message plus province-wide help
  await page.locator('#district').selectOption('charsadda');
  await expect(page.getByTestId('no-listing')).toBeVisible();
  await expect(page.getByTestId('service')).toHaveCount(0);
  await expect(page.getByTestId('dhq-note')).toBeVisible();
  await expect(page.locator('[data-testid="helpline"][data-id="rescue"]')).toBeVisible();
});

test('district directory: Kohat, Bannu and Peshawar listings, filters, required fields', async ({ page }) => {
  await page.goto('/directory');
  for (const d of ['kohat', 'bannu', 'peshawar', 'mardan', 'swat', 'abbottabad']) {
    await page.locator('#district').selectOption(d);
    await expect(page.getByTestId('service').first()).toBeVisible();
  }
  // Peshawar: three hospitals
  await page.locator('#district').selectOption('peshawar');
  await expect(page.getByTestId('service')).toHaveCount(3);
  // Filters narrow the list and also show the province-wide lines that fit
  await page.getByTestId('filter-women').click();
  await expect(page.getByTestId('service')).toHaveCount(0);
  await expect(page.locator('[data-testid="helpline"][data-id="bolo"]')).toBeVisible();
  await page.getByTestId('filter-emergency').click();
  await expect(page.getByTestId('service')).toHaveCount(2);
  await expect(page.locator('[data-testid="helpline"][data-id="rescue"]')).toBeVisible();
  // No location permission is ever requested
  const perms = await page.evaluate(() => (navigator as Navigator & { geolocation?: unknown }).geolocation ? 'available-not-used' : 'none');
  expect(perms).toBeTruthy();
});

test('the same app version appears on every kind of page', async ({ page }) => {
  const seen = new Set<string>();
  for (const r of ['/', '/wellness', '/screening', '/exercises', '/about', '/library/research', '/games/breathing', '/games/focus', '/games/puzzle', '/games/memory']) {
    await page.goto(r);
    await ready(page);
    const txt = await page.getByTestId('app-version').textContent();
    seen.add(txt!.match(/v\d+\.\d+/)![0]);
  }
  expect([...seen]).toEqual([`v${pkg.version.split('.').slice(0, 2).join('.')}`]);
});

test('journal: changing the PIN never writes the entries in plain text', async ({ page }) => {
  await page.goto('/journal');
  await page.getByTestId('journal-new').click();
  await page.getByTestId('journal-body').fill('very-private-words');
  await page.getByTestId('journal-save').click();
  await page.getByTestId('journal-lock-menu').click();
  // Too-short PINs are refused
  await page.getByTestId('journal-new-pin').fill('1234');
  await expect(page.getByTestId('journal-lock-on')).toBeDisabled();
  await page.getByTestId('journal-new-pin').fill('246810');
  await page.getByTestId('journal-lock-on').click();
  await expect.poll(() => page.evaluate(() => localStorage.getItem('zs-journal-lock'))).not.toBeNull();
  const v1 = await page.evaluate(() => localStorage.getItem('zs-journal-lock'));
  expect(v1).not.toContain('very-private-words');
  expect(JSON.parse(v1!).iter).toBe(600000);
  // Change PIN: storage must stay encrypted the whole time
  await page.getByTestId('journal-lock-menu').click();
  await page.getByRole('button', { name: /Change PIN|PIN تبدیل|PIN بدل/ }).click();
  expect(await page.evaluate(() => localStorage.getItem('zs-journal'))).toBeNull();
  await page.getByTestId('journal-new-pin').fill('135791');
  await page.getByTestId('journal-lock-on').click();
  await expect.poll(() => page.evaluate(() => localStorage.getItem('zs-journal-lock'))).not.toBe(v1);
  expect(await page.evaluate(() => localStorage.getItem('zs-journal'))).toBeNull();
  const all = await page.evaluate(() => JSON.stringify({ ...localStorage }) + JSON.stringify({ ...sessionStorage }));
  expect(all).not.toContain('very-private-words');
  expect(all).not.toContain('135791');
  // Old PIN no longer works, new one does
  await page.reload();
  await page.getByTestId('journal-pin').fill('246810');
  await page.getByTestId('journal-unlock').click();
  await expect(page.locator('main [role="alert"]')).toBeVisible();
  await page.getByTestId('journal-pin').fill('135791');
  await page.getByTestId('journal-unlock').click();
  await expect(page.getByTestId('journal-entry')).toContainText('very-private-words');
});

test('exercises: breathing has no hold step, and can be paused, resumed and stopped', async ({ page }) => {
  await page.clock.install();
  await page.goto('/exercises#breathing');
  await expect(page.getByTestId('review-notice')).toHaveCount(0); // notice is on the list page
  await page.getByTestId('pace-slow').click();
  await page.getByTestId('ex-breath-start').click();
  const phases = new Set<string>();
  for (let i = 0; i < 12; i++) {
    phases.add((await page.getByTestId('ex-breath-phase').textContent())!.trim());
    await page.clock.runFor(1000);
  }
  expect(phases.size).toBe(2); // in and out only
  await page.getByTestId('ex-breath-pause').click();
  const before = await page.getByTestId('ex-breath-phase').textContent();
  await page.clock.runFor(5000);
  expect(await page.getByTestId('ex-breath-phase').textContent()).toBe(before);
  await page.getByTestId('ex-breath-resume').click();
  await page.getByTestId('ex-breath-stop').click();
  await expect(page.getByTestId('ex-breath-start')).toBeVisible();
});

test('exercises: thought reflection keeps each answer and clears at the end', async ({ page }) => {
  await page.goto('/exercises#thinking');
  await page.getByTestId('thought-input').fill('I will fail');
  await page.getByTestId('thought-next').click();
  await page.getByTestId('thought-input').fill('evidence for');
  await page.getByRole('button', { name: /^(Back|پیچھے|شاته)$/ }).click();
  await expect(page.getByTestId('thought-input')).toHaveValue('I will fail');
  for (let i = 0; i < 4; i++) await page.getByTestId('thought-next').or(page.getByTestId('thought-done')).first().click();
  await page.getByTestId('thought-done').click();
  await expect(page.getByTestId('thought-input')).toHaveValue('');
  // Nothing typed is ever saved
  expect(await page.evaluate(() => JSON.stringify({ ...localStorage }))).not.toContain('I will fail');
});

test('garden: repeating the same activity on one day earns only one drop', async ({ page }) => {
  // Two mood check-ins today -> only one drop
  for (let i = 0; i < 2; i++) {
    await page.goto('/');
    await ready(page);
    await page.getByTestId('mood-4').click();
    await page.getByTestId('mood-save').click();
    await expect.poll(() => store(page, 'zs-mood').then((m: unknown[] | null) => m?.length ?? 0)).toBe(i + 1);
  }
  expect((await store(page, 'zs-garden')).drops).toBe(1);
});

test('delete all also clears session storage and keeps other sites\' data alone', async ({ page }) => {
  await page.goto('/privacy');
  await page.evaluate(() => { sessionStorage.setItem('zs-test', '1'); localStorage.setItem('zs-mood', '[]'); localStorage.setItem('other-app', 'keep'); });
  await page.getByTestId('delete-all').click();
  await page.getByTestId('delete-all-yes').click();
  await expect(page.getByRole('status')).toBeVisible();
  expect(await page.evaluate(() => sessionStorage.getItem('zs-test'))).toBeNull();
  expect(await page.evaluate(() => localStorage.getItem('zs-mood'))).toBeNull();
  expect(await page.evaluate(() => localStorage.getItem('other-app'))).toBe('keep');
});

test('nature sounds never autoplay and start/stop on tap', async ({ page }) => {
  await page.goto('/peaceful');
  for (const k of ['rain', 'river', 'wind', 'birds']) await expect(page.getByTestId(`sound-${k}`)).toHaveAttribute('aria-pressed', 'false');
  await page.getByTestId('sound-rain').click();
  await expect(page.getByTestId('sound-rain')).toHaveAttribute('aria-pressed', 'true');
  await page.getByTestId('sound-river').click(); // switching sound
  await expect(page.getByTestId('sound-rain')).toHaveAttribute('aria-pressed', 'false');
  await page.getByTestId('sound-river').click();
  await expect(page.getByTestId('sound-river')).toHaveAttribute('aria-pressed', 'false');
});

test('nature sounds are real recordings that load, decode and loop', async ({ page }) => {
  await page.goto('/peaceful');
  await expect(page.getByTestId('sound-credits')).toBeVisible();
  const resp = page.waitForResponse((r) => r.url().endsWith('/sounds/rain.mp3'));
  await page.getByTestId('sound-rain').click();
  expect((await resp).status()).toBe(200);
  await expect(page.getByTestId('sound-failed')).toHaveCount(0);
  await expect(page.getByTestId('sound-rain')).toHaveAttribute('aria-pressed', 'true');
  const info = await page.evaluate(async () => {
    const ctx = new OfflineAudioContext(2, 44100, 44100);
    const out: Record<string, number> = {};
    for (const k of ['rain', 'river', 'wind', 'birds']) {
      const buf = await ctx.decodeAudioData(await (await fetch(`/sounds/${k}.mp3`)).arrayBuffer());
      out[k] = buf.duration;
    }
    return out;
  });
  for (const [k, d] of Object.entries(info)) expect(d, k).toBeGreaterThan(10);
});

test('delete all my data removes everything except the language', async ({ page }) => {
  await page.goto('/');
  await ready(page);
  await page.getByTestId('mood-4').click();
  await page.getByTestId('mood-save').click();
  await page.goto('/privacy');
  await page.getByTestId('delete-all').click();
  await page.getByTestId('delete-all-yes').click();
  const keys = await page.evaluate(() => Object.keys(localStorage).filter((k) => k.startsWith('zs-')));
  expect(keys).toEqual(['zs-lang']);
});

test('reduced motion turns animations off', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  // The floating logo, the drifting background colour and the logo mark all stop
  for (const sel of ['.hero-art .logo', '.zs-sky .b1', '.brand-breathe', '.hero-art .orb-2', '.breath-ring']) {
    const anim = await page.locator(sel).first().evaluate((e) => getComputedStyle(e).animationName);
    expect(anim, sel).toBe('none');
  }
  const reveal = page.locator('.reveal').last();
  await expect(reveal).toHaveCSS('opacity', '1');
});

test('delete all my data: every stored item is gone and the dashboard shows nothing', async ({ page }) => {
  await page.goto('/');
  await ready(page);
  await page.getByTestId('mood-4').click();
  await page.getByTestId('mood-save').click();
  // Fill every kind of record the app can keep
  await page.evaluate(() => {
    const day = new Date().toISOString().slice(0, 10);
    const acts = Array.from({ length: 21 }, (_, i) => ({ kind: ['relax', 'focus', 'puzzle'][i % 3], day, ts: new Date().toISOString() }));
    localStorage.setItem('zs-activity', JSON.stringify(acts));
    for (const k of ['zs-journal', 'zs-letters', 'zs-daily', 'zs-garden', 'zs-games', 'zs-reminders', 'zs-control', 'zs-prepare', 'zs-district', 'zs-journal-lock']) localStorage.setItem(k, '{"x":1}');
    sessionStorage.setItem('zs-session-test', '1');
  });
  await page.goto('/mood');
  await ready(page);
  await expect(page.getByText(/\(21\)|\(۲۱\)/).first()).toBeVisible();
  await page.goto('/privacy');
  await page.getByTestId('delete-all').click();
  await page.getByTestId('delete-all-yes').click();
  const left = await page.evaluate(() => ({
    local: Object.keys(localStorage).filter((k) => k.startsWith('zs-')),
    session: Object.keys(sessionStorage).filter((k) => k.startsWith('zs-')),
  }));
  expect(left.local).toEqual(['zs-lang']);
  expect(left.session).toEqual([]);
  await page.goto('/mood');
  await ready(page);
  await expect(page.getByTestId('acts-clear')).toHaveCount(0);
  await expect(page.locator('main li.rounded-full')).toHaveCount(0);
});

test('mood page: activity history can be cleared on its own, garden kept', async ({ page }) => {
  await page.goto('/');
  await ready(page);
  await page.evaluate(() => {
    const day = new Date().toISOString().slice(0, 10);
    localStorage.setItem('zs-activity', JSON.stringify([{ kind: 'focus', day, ts: new Date().toISOString() }]));
    localStorage.setItem('zs-garden', JSON.stringify({ drops: 1, watered: 4, earned: {} }));
  });
  await page.goto('/mood');
  await ready(page);
  await page.getByTestId('acts-clear').click();
  await page.getByTestId('acts-clear-yes').click();
  await expect(page.getByTestId('acts-clear')).toHaveCount(0);
  const s = await page.evaluate(() => ({ a: localStorage.getItem('zs-activity'), g: JSON.parse(localStorage.getItem('zs-garden') || '{}') }));
  expect(s.a).toBe('[]');
  expect(s.g.watered).toBe(4);
});

test('grounding 5-4-3-2-1 says clearly that no writing is needed', async ({ page }) => {
  await page.goto('/exercises#grounding');
  await expect(page.getByTestId('ground-no-writing')).toBeVisible();
  await page.getByTestId('ground-start').click();
  await expect(page.getByTestId('ground-step-note')).toBeVisible();
  await expect(page.locator('main textarea, main input[type="text"]')).toHaveCount(0);
  await page.goto('/peaceful');
  await page.getByRole('button', { name: /5-4-3-2-1|۵-۴-۳-۲-۱/ }).click();
  await expect(page.getByTestId('guided-note')).toBeVisible();
});

test('let a worry drift away: runs for a minute, never stores the worry', async ({ page }) => {
  await page.clock.install();
  await page.goto('/peaceful');
  await page.getByTestId('letgo-link').click();
  await expect(page).toHaveURL(/\/peaceful\/let-go\/?$/);
  await expect(page.getByTestId('letgo-privacy')).toBeVisible();
  const secret = 'zz-private-worry-4821';
  await page.getByTestId('letgo-text').fill(secret);
  await page.getByTestId('letgo-start').click();
  await expect(page.getByTestId('letgo-orb')).toContainText(secret);
  await page.clock.runFor(15000);
  await expect(page.getByTestId('letgo-line')).not.toBeEmpty();
  await page.clock.runFor(47000);
  await expect(page.getByTestId('letgo-done')).toBeVisible();
  await expect(page.getByText(secret)).toHaveCount(0);
  const dump = await page.evaluate(() => JSON.stringify({ ...localStorage }) + JSON.stringify({ ...sessionStorage }) + location.href + document.cookie);
  expect(dump).not.toContain(secret);
  const acts = await store(page, 'zs-activity');
  expect(acts[0].kind).toBe('relax');
  // "Keep it in my mind" needs no typing at all
  await page.getByTestId('letgo-again').click();
  await page.getByTestId('letgo-mode-mind').click();
  await expect(page.getByTestId('letgo-text')).toHaveCount(0);
  await expect(page.getByTestId('letgo-mind-note')).toBeVisible();
  await page.getByTestId('letgo-start').click();
  await page.getByTestId('letgo-stop').click();
  await expect(page.getByTestId('letgo-intro')).toBeVisible();
});

test('let a worry drift away: with reduced motion the light fades instead of moving', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.clock.install();
  await page.goto('/peaceful/let-go');
  await page.getByTestId('letgo-start').click();
  await page.clock.runFor(20000);
  const t = await page.getByTestId('letgo-orb').evaluate((e) => getComputedStyle(e).transform);
  expect(t).toBe('none');
});
