import { expect, test } from '@playwright/test';

test('resume download returns the reviewed PDF', async ({ request, page }) => {
  const response = await request.get('/resume.pdf');
  expect(response.ok()).toBeTruthy();
  expect(response.headers()['content-type']).toBe('application/pdf');
  expect(response.headers()['content-disposition']).toContain('attachment');
  expect((await response.body()).subarray(0, 5).toString()).toBe('%PDF-');
  await page.goto('/');
  const download = page.waitForEvent('download');
  await page
    .locator('#top')
    .getByRole('link', { name: /Download résumé/ })
    .click();
  expect((await download).suggestedFilename()).toBe('Kuldip_Kumar_Sah.pdf');
});
