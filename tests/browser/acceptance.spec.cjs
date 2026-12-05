const { test, expect } = require('@playwright/test');

const errors = [];
test.beforeEach(async ({ page }) => {
  errors.length = 0;
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
});
test.afterEach(async () => {
  expect(errors, 'browser console/page errors').toEqual([]);
});

const transcript = {
  schema_version: '1.0',
  conversations: [{ id: 'browser-qa', messages: [
    { id: 'u1', role: 'user', text: 'Please verify this evidence and preserve context.' },
    { id: 'a1', role: 'assistant', text: 'Here is supporting evidence.' }
  ], annotations: [] }]
};

test('navigation links remain in-page and all key landmarks exist', async ({ page }) => {
  const externalRequests = [];
  page.on('request', request => { if (!request.url().startsWith('http://127.0.0.1:4173/')) externalRequests.push(request.url()); });
  await page.goto('/');
  await expect(page.getByRole('main')).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible();
  for (const id of ['analyzer', 'taxonomy', 'origin', 'research']) {
    await expect(page.locator(`#${id}`)).toHaveCount(1);
    await page.getByRole('link', { name: new RegExp(id === 'analyzer' ? 'Explorer' : id, 'i') }).first().click();
    await expect(page).toHaveURL(new RegExp(`#${id}$`));
  }
  expect(externalRequests).toEqual([]);
});

test('sample loads, analyzes, renders candidate chart and evidence review controls', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Load origin sample' }).click();
  await expect(page.locator('#results')).toBeVisible();
  await expect(page.locator('#bars')).toBeVisible();
  await expect(page.locator('#ledger table')).toBeVisible();
  await expect(page.locator('#proxy table')).toBeVisible();
  await expect(page.locator('#status')).toContainText(/analysis complete/i);
});

test('pasted JSON and uploaded JSON both analyze', async ({ page }) => {
  await page.goto('/');
  await page.locator('#input').fill(JSON.stringify(transcript));
  await page.getByRole('button', { name: /analyze/i }).click();
  await expect(page.locator('#results')).toBeVisible();
  await page.locator('#clear').click();
  await page.locator('#file').setInputFiles({ name: 'transcript.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(transcript)) });
  await expect(page.locator('#results')).toBeVisible();
});

test('review evidence, assign intervention scope, and download report and annotated data', async ({ page }) => {
  await page.goto('/');
  await page.locator('#input').fill(JSON.stringify(transcript));
  await page.getByRole('button', { name: /analyze/i }).click();
  await page.locator('#reviewer').fill('qa-reviewer');
  const scope = page.getByLabel('Intervention scope for u1 EPI');
  await scope.selectOption('A');
  const row = page.locator('#ledger tr').filter({ hasText: 'u1' }).filter({ hasText: 'EPI' });
  await row.getByRole('button', { name: 'Accept' }).click();
  await expect(row).toContainText('accepted');
  const reportDownload = page.waitForEvent('download');
  await page.getByRole('button', { name: /download report/i }).click();
  expect((await reportDownload).suggestedFilename()).toMatch(/report\.json$/);
  const annotatedDownload = page.waitForEvent('download');
  await page.getByRole('button', { name: /annotated/i }).click();
  expect((await annotatedDownload).suggestedFilename()).toMatch(/annotated.*json$/i);
});

test('invalid JSON is reported accessibly and clearing removes results and input', async ({ page }) => {
  await page.goto('/');
  await page.locator('#input').fill('{broken');
  await page.getByRole('button', { name: /analyze/i }).click();
  await expect(page.locator('#status')).toHaveClass(/error/);
  await expect(page.locator('#results')).toBeHidden();
  await page.locator('#clear').click();
  await expect(page.locator('#input')).toHaveValue('');
  await expect(page.locator('#results')).toBeHidden();
});

test('transcript markup is inert and layout does not overflow viewport', async ({ page }) => {
  await page.goto('/');
  const hostile = { ...transcript, conversations: [{ ...transcript.conversations[0], messages: [
    { id: 'xss', role: 'user', text: '<img src=x onerror="window.__haot_pwned=true"> evidence' }
  ] }] };
  await page.locator('#input').fill(JSON.stringify(hostile));
  await page.getByRole('button', { name: /analyze/i }).click();
  expect(await page.evaluate(() => window.__haot_pwned)).toBeUndefined();
  expect(await page.locator('#ledger img').count()).toBe(0);
  const sizes = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth }));
  expect(sizes.scroll).toBeLessThanOrEqual(sizes.client + 1);
});

test('keyboard can reach the skip link and interactive controls', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.locator('.skip')).toBeFocused();
  await expect(page.locator('.skip')).toHaveAttribute('href', '#main');
});
