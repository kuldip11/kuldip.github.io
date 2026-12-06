import { expect, test } from '@playwright/test';

test('permanently redirects the résumé page to the PDF', async ({ request }) => {
  const response = await request.get('/resume', { maxRedirects: 0 });

  expect(response.status()).toBe(308);
  expect(response.headers().location).toBe('/resume.pdf');

  const pdf = await request.get('/resume.pdf');
  expect(pdf.ok()).toBe(true);
  expect(pdf.headers()['content-type']).toContain('application/pdf');
});
