import { expect, test } from '@playwright/test';

const metadataRoutes = [
  '/',
  '/about',
  '/projects',
  '/projects/servora',
  '/projects/tallylite',
  '/articles',
  '/articles/react-monorepo-shared-contracts-not-shared-everything',
] as const;

test.describe('SEO', () => {
  test('home page has a title and description', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle('Kuldip Kumar Sah | Senior Frontend Engineer, React & Next.js');
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /Senior Frontend Engineer/i);
  });

  for (const route of metadataRoutes) {
    test(`${route} exposes canonical, OpenGraph and Twitter metadata`, async ({ page, request }) => {
      await page.goto(route);

      await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
      const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
      expect(new URL(canonical!).pathname).toBe(route);
      expect((await page.title()).match(/Kuldip Kumar Sah/g)).toHaveLength(1);
      await expect(page.getByRole('heading', { name: 'Hiring a Senior Frontend Engineer?' })).toHaveCount(1);
      await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', /.+/);
      await expect(page.locator('meta[property="og:description"]')).toHaveAttribute('content', /.+/);
      await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
      await expect(page.locator('meta[name="twitter:title"]')).toHaveAttribute('content', /.+/);
      await expect(page.locator('meta[name="twitter:description"]')).toHaveAttribute('content', /.+/);
      await expect(page.locator('meta[name="keywords"]')).toHaveCount(0);
      const image = await page.locator('meta[property="og:image"]').getAttribute('content');
      const imagePath = `${route === '/' ? '' : route}/opengraph-image`;
      expect(new URL(image!).pathname).toBe(imagePath);
      const imageResponse = await request.get(imagePath);
      expect(imageResponse.ok()).toBe(true);
      expect(imageResponse.headers()['content-type']).toBe('image/png');
    });
  }

  test('contains Person and WebSite structured data only on the homepage', async ({ page }) => {
    await page.goto('/');

    const homeJsonLd = page.locator('script[type="application/ld+json"]');
    await expect(homeJsonLd).toHaveCount(1);
    const homeContent = await homeJsonLd.first().textContent();
    expect(homeContent).toContain('WebSite');
    expect(homeContent).toContain('Person');
    expect(homeContent).toContain('Kuldip Kumar Sah');

    await page.goto('/about');
    const scripts = page.locator('script[type="application/ld+json"]');
    const count = await scripts.count();
    for (let index = 0; index < count; index += 1) {
      expect(await scripts.nth(index).textContent()).not.toContain('WebSite');
    }
  });

  test('project case study exposes Article structured data', async ({ page }) => {
    await page.goto('/projects/servora');

    const content = await page.locator('script[type="application/ld+json"]').first().textContent();
    expect(content).toContain('"@type":"Article"');
    expect(content).toContain('Servora');
  });

  test('article detail exposes Article structured data', async ({ page }) => {
    await page.goto('/articles/react-monorepo-shared-contracts-not-shared-everything');

    const content = await page.locator('script[type="application/ld+json"]').first().textContent();
    expect(content).toContain('"@type":"Article"');
    expect(content).toContain('Kuldip Kumar Sah');
  });

  test('returns a 404 with links to Home and Projects for an unknown route', async ({ page }) => {
    const response = await page.goto('/no-such-portfolio-page');

    expect(response?.status()).toBe(404);
    const main = page.getByRole('main');
    await expect(main.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
    await expect(main.getByRole('link', { name: 'Projects' })).toHaveAttribute('href', '/projects');
  });

  test('robots.txt and sitemap.xml expose public routes', async ({ request }) => {
    const robotsResponse = await request.get('/robots.txt');
    expect(robotsResponse.ok()).toBeTruthy();
    expect(await robotsResponse.text()).toContain('User-Agent');

    const sitemapResponse = await request.get('/sitemap.xml');
    expect(sitemapResponse.ok()).toBeTruthy();
    const sitemap = await sitemapResponse.text();
    expect(sitemap).toContain('<urlset');
    expect(sitemap).toContain('/projects');
    expect(sitemap).toContain('/projects/servora');
    expect(sitemap).toContain('/articles');
    expect(sitemap).toContain('/about');
    expect(sitemap).not.toContain('/resume');
  });
});
