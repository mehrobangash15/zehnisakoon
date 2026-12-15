import { test, expect, ready } from './fixtures';
import type { Page } from '@playwright/test';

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

  test('is labelled experimental, scores correctly, back and restart work', async ({ page }) => {
    await page.goto('/screening');
    await expect(page.getByTestId('experimental-note')).toBeVisible();
    await page.getByTestId('screening-start').click();
    // Back keeps the previous answer selected
    await page.getByTestId('answer-1').click();
    await page.getByTestId('screening-back').click();
    await expect(page.getByTestId('answer-1')).toHaveAttribute('aria-pressed', 'true');
    // "Never" to everything: question 2 (still enjoying things) is reverse-scored
    await answerAll(page, 0);
    await page.getByTestId('safety-no').click();
    await expect(page.getByTestId('screening-result')).toHaveAttribute('data-level', 'resultGood');
    await expect(page.getByTestId('experimental-note')).toBeVisible();
    await page.getByTestId('screening-restart').click();
    await page.getByTestId('screening-start').click();
    await answerAll(page, 3);
    await page.getByTestId('safety-no').click();
    await expect(page.getByTestId('screening-result')).toHaveAttribute('data-level', 'resultSevere');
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
  await expect(page.locator('main [role="status"]')).toBeVisible();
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
  await expect(page.getByTestId('memory-won')).toBeVisible();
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
  await page.getByTestId('puzzle-shuffle').click();
  await expect(page.getByTestId('puzzle-solved')).toHaveCount(0);
});

test.describe('focus challenge', () => {
  test('spot the differences', async ({ page }) => {
    await page.goto('/games/focus');
    await page.getByTestId('focus-start').click();
    const spots = page.locator('[data-testid="diff-spot"][data-diff="1"]');
    const half = (await spots.count()) / 2;
    for (let i = 0; i < half; i++) await spots.nth(i).dispatchEvent('click');
    await expect(page.getByTestId('focus-won')).toBeVisible();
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
  const empty = await page.locator('#district option').evaluateAll((os) => os.map((o) => (o as HTMLOptionElement).value).find((v) => v && !['peshawar', 'mardan', 'swat', 'abbottabad'].includes(v)));
  await page.locator('#district').selectOption(empty!);
  await expect(page.getByTestId('no-listing')).toBeVisible();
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
