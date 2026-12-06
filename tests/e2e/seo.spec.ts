import { expect, test } from '@playwright/test';

const routes = [
  '/',
  '/work/kotak-811',
  '/work/assivo',
  '/work/servora',
  '/work/homesharp-terrasharp',
  '/work/tallylite',
  '/articles',
  '/articles/react-monorepo-shared-contracts-not-shared-everything',
];
for (const route of routes) {
  test(`${route} has canonical and social metadata without keyword stuffing`, async ({ page }) => {
    await page.goto(route);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      route === '/' ? /^https?:\/\/[^/]+\/?$/ : new RegExp(`${route.replaceAll('/', '\\/')}$`),
    );
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', /.+/);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /og.jpg/);
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.+/);
    await expect(page.locator('meta[name="keywords"]')).toHaveCount(0);
  });
}

test('homepage has Person data and a sitemap containing only canonical pages', async ({ page, request }) => {
  await page.goto('/');
  const json = await page.locator('script[type="application/ld+json"]').textContent();
  expect(json).toContain('Person');
  expect(json).toContain('Pune');
  const sitemap = await (await request.get('/sitemap.xml')).text();
  for (const slug of ['kotak-811', 'assivo', 'servora', 'homesharp-terrasharp', 'tallylite'])
    expect(sitemap).toContain(`/work/${slug}`);
  for (const old of ['/about', '/resume', '/projects']) expect(sitemap).not.toContain(old);
  expect((await request.get('/robots.txt')).ok()).toBeTruthy();
});
