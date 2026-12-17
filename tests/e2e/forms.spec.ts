import { test, expect, ready } from './fixtures';

// Forms and flows that had no dedicated test before the v3.2 audit.

test('worry control (youth): add, remove, sort, plan, save, start again', async ({ page, pick }) => {
  await page.goto('/youth/control');
  await ready(page);
  const worry = page.locator('main input').first();
  await worry.fill('exam-worry');
  await worry.press('Enter');
  await worry.fill('weather-worry');
  await page.getByRole('button', { name: pick({ ps: 'زیات کړئ', ur: 'شامل کریں', en: 'Add' }) }).click();
  await worry.fill('remove-me');
  await worry.press('Enter');
  await page.getByRole('listitem').filter({ hasText: 'remove-me' }).getByRole('button').click();
  await expect(page.getByText('remove-me')).toHaveCount(0);
  await page.getByRole('button', { name: pick({ ps: 'بل ګام', ur: 'اگلا قدم', en: 'Next step' }) }).click();
  const next = page.getByRole('button', { name: pick({ ps: 'بل ګام', ur: 'اگلا قدم', en: 'Next step' }) });
  await expect(next).toBeDisabled();
  const can = pick({ ps: 'زه پرې اغېز کولی شم', ur: 'میں اثر ڈال سکتا/سکتی ہوں', en: 'I can influence this' });
  const cannot = pick({ ps: 'زما په واک کې نه دی', ur: 'میرے اختیار میں نہیں', en: 'Outside my control' });
  await page.getByRole('listitem').filter({ hasText: 'exam-worry' }).getByRole('button', { name: can }).click();
  await page.getByRole('listitem').filter({ hasText: 'weather-worry' }).getByRole('button', { name: cannot }).click();
  await next.click();
  await page.getByLabel('exam-worry').fill('study-30-min');
  await page.getByRole('button', { name: pick({ ps: 'زما پلان خوندي کړئ', ur: 'میرا پلان محفوظ کریں', en: 'Save my plan' }) }).click();
  await expect(page.getByTestId('control-plan')).toContainText('study-30-min');
  await expect(page.getByTestId('control-plan')).not.toContainText('weather-worry');
  // Kept after a reload (same day)
  await page.reload();
  await ready(page);
  await expect(page.getByTestId('control-plan')).toContainText('study-30-min');
  await page.getByRole('button', { name: pick({ ps: 'بیا پیل کړئ', ur: 'دوبارہ شروع کریں', en: 'Start again' }) }).click();
  await expect(page.getByTestId('control-plan')).toHaveCount(0);
});

test('doctor-visit notes: saved on the phone, cleared only after confirming, print does not crash', async ({ page, pick }) => {
  await page.goto('/prepare');
  await ready(page);
  await page.evaluate(() => { window.print = () => {}; });
  const first = page.locator('main textarea').first();
  await first.fill('trouble-sleeping-notes');
  await page.reload();
  await ready(page);
  await expect(page.locator('main textarea').first()).toHaveValue('trouble-sleeping-notes');
  await page.evaluate(() => { window.print = () => {}; });
  await page.getByRole('button', { name: pick({ ps: 'چاپ / PDF', ur: 'پرنٹ / PDF', en: 'Print / save as PDF' }) }).click();
  await page.getByRole('button', { name: pick({ ps: 'پاک یې کړئ', ur: 'صاف کریں', en: 'Clear' }) }).click();
  // Asks first; Cancel keeps the notes
  await page.getByRole('button', { name: pick({ ps: 'نه', ur: 'نہیں', en: 'Cancel' }), exact: true }).click();
  await expect(page.locator('main textarea').first()).toHaveValue('trouble-sleeping-notes');
  await page.getByRole('button', { name: pick({ ps: 'پاک یې کړئ', ur: 'صاف کریں', en: 'Clear' }) }).click();
  await page.getByRole('button', { name: pick({ ps: 'هو، پاک یې کړئ', ur: 'ہاں، مٹا دیں', en: 'Yes, delete' }) }).click();
  await expect(page.locator('main textarea').first()).toHaveValue('');
});

test('daily reminder: turns on, keeps its time, shows once a day inside the app, turns off', async ({ page }) => {
  await page.goto('/daily');
  await ready(page);
  await page.getByTestId('reminder-toggle').check();
  await page.locator('input[type="time"]').fill('00:00');
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('zs-reminders') || '{}'));
  expect(saved).toMatchObject({ enabled: true, time: '00:00' });
  // The in-app reminder appears on the next page load (time has passed, nothing done today)
  await page.goto('/');
  await ready(page);
  const banner = page.locator('[role="status"]').filter({ has: page.locator('a[href="/daily"]') });
  await expect(banner).toBeVisible();
  // ...but only once a day
  await page.reload();
  await ready(page);
  await expect(banner).toHaveCount(0);
  await page.goto('/daily');
  await ready(page);
  await page.getByTestId('reminder-toggle').uncheck();
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('zs-reminders') || '{}').enabled)).toBe(false);
});

test('daily reminder: says so when the browser blocks notifications', async ({ page, context }) => {
  await context.addInitScript(() => {
    Object.defineProperty(window, 'Notification', { value: { permission: 'denied', requestPermission: async () => 'denied' }, configurable: true });
  });
  await page.goto('/daily');
  await ready(page);
  await page.getByTestId('reminder-toggle').check();
  await expect(page.getByTestId('reminder-no-notify')).toBeVisible();
});

test('journal open in one tab forgets its entries when all data is deleted in another tab', async ({ page, context }) => {
  await page.goto('/journal');
  await ready(page);
  await page.getByTestId('journal-new').click();
  await page.getByTestId('journal-body').fill('should-be-gone');
  await page.getByTestId('journal-save').click();
  await expect(page.getByTestId('journal-entry')).toHaveCount(1);

  const other = await context.newPage();
  await other.goto('/privacy');
  await ready(other);
  await other.getByTestId('delete-all').click();
  await other.getByTestId('delete-all-yes').click();

  await expect(page.getByTestId('journal-entry')).toHaveCount(0);
  // A new entry in the first tab must not bring the deleted one back
  await page.getByTestId('journal-new').click();
  await page.getByTestId('journal-body').fill('fresh-start');
  await page.getByTestId('journal-save').click();
  const stored = await page.evaluate(() => localStorage.getItem('zs-journal') || '');
  expect(stored).toContain('fresh-start');
  expect(stored).not.toContain('should-be-gone');
});
