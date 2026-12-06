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
for (const width of [360, 390, 768, 1024, 1440, 1920]) {
  test(`all public pages fit ${width}px in light and dark themes`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const scheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme: scheme });
      for (const route of routes) {
        await page.goto(route);
        await expect(page.getByRole('main')).toBeVisible();
        await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth),
        ).toBeLessThanOrEqual(1);
      }
    }
  });
}

for (const width of [320, 360, 390, 768, 1024, 1440, 1920]) {
  test(`homepage heading, chips and controls fit at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    for (const text of await page.locator('h1, h2').allTextContents()) {
      const heading = text.replaceAll('SaaS', 'SAAS');
      expect(heading).not.toMatch(/[a-z][A-Z][a-z]|Frontend\S|workbehind|products\.Clear/);
      expect(heading).toMatch(/\w+ \w+/);
    }

    const lines = await page.locator('h1').evaluate((heading) => {
      const range = document.createRange();
      range.selectNodeContents(heading);
      return range.getClientRects().length;
    });
    expect(lines).toBeLessThanOrEqual(width < 768 ? 5 : 4);

    const chips = [...(await page.locator('.hero-proof-chip').all()), page.locator('.hero-photo-frame figcaption')];
    const visual = (await page.locator('.hero-visual').boundingBox())!;
    const boxes = await Promise.all(chips.map((chip) => chip.boundingBox()));
    for (const [index, box] of boxes.entries()) {
      expect(box).not.toBeNull();
      if (!box) continue;
      expect(box.x).toBeGreaterThanOrEqual(visual.x);
      expect(box.x + box.width).toBeLessThanOrEqual(visual.x + visual.width);
      expect(box.y).toBeGreaterThanOrEqual(visual.y);
      expect(box.y + box.height).toBeLessThanOrEqual(visual.y + visual.height);
      for (const other of boxes.slice(index + 1)) {
        if (!other) continue;
        expect(
          box.x < other.x + other.width &&
            other.x < box.x + box.width &&
            box.y < other.y + other.height &&
            other.y < box.y + box.height,
        ).toBe(false);
      }
    }

    for (const control of await page
      .locator('header a:visible, header button:visible, main a:visible, .pitch-contact a')
      .all()) {
      const box = (await control.boundingBox())!;
      expect(box.height).toBeGreaterThanOrEqual(44);
      expect(box.width).toBeGreaterThanOrEqual(44);
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(width);
    }
  });
}
