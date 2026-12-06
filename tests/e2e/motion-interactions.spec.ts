import { expect, test } from '@playwright/test';

test('portrait depth follows the pointer and returns to rest', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/', { waitUntil: 'networkidle' });
  const visual = page.locator('.hero-visual');
  const box = (await visual.boundingBox())!;
  const depth = () =>
    visual.evaluate((element) => {
      const matrix = new DOMMatrix(getComputedStyle(element).transform);
      return Math.abs(matrix.m13) + Math.abs(matrix.m23);
    });
  await page.mouse.move(box.x + box.width * 0.85, box.y + box.height * 0.2);
  await expect.poll(depth).toBeGreaterThan(0.02);
  await page.mouse.move(10, 90);
  await expect.poll(depth).toBeLessThan(0.001);
});

test('diagram signals finish once and reduced motion interrupts safely', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const diagram = page.locator('.diagram-animation').first();
  await diagram.scrollIntoViewIfNeeded();
  await expect
    .poll(() =>
      diagram.evaluate((element) =>
        element.getAnimations({ subtree: true }).some((animation) => animation.playState === 'running'),
      ),
    )
    .toBe(true);
  await expect
    .poll(() =>
      diagram
        .locator('.diagram-node')
        .evaluateAll((nodes) => nodes.every((node) => getComputedStyle(node).opacity === '1')),
    )
    .toBe(true);
  await expect
    .poll(() =>
      diagram
        .locator('.diagram-signals path')
        .evaluateAll((paths) => paths.every((path) => getComputedStyle(path).opacity === '0')),
    )
    .toBe(true);
  await page.locator('#top').scrollIntoViewIfNeeded();
  await diagram.scrollIntoViewIfNeeded();
  await expect
    .poll(() =>
      diagram.evaluate((element) =>
        element.getAnimations({ subtree: true }).some((animation) => animation.playState === 'running'),
      ),
    )
    .toBe(false);

  await page.reload();
  await diagram.scrollIntoViewIfNeeded();
  await page.waitForTimeout(100);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect
    .poll(() =>
      diagram
        .locator('.diagram-node')
        .evaluateAll((nodes) =>
          nodes.every((node) => getComputedStyle(node).opacity === '1' && getComputedStyle(node).transform === 'none'),
        ),
    )
    .toBe(true);
  await expect(diagram.locator('.diagram-signals')).toBeHidden();
  expect(await page.locator('.hero-visual').evaluate((element) => getComputedStyle(element).transform)).toBe('none');
  await expect(page.locator('.pitch-proof .count-value')).toHaveText(['40%', '90+', '6', '50+']);
});

test('decorative hero movement comes to rest', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  await expect
    .poll(() =>
      page
        .locator('.hero-visual')
        .evaluate(
          (element) =>
            element.getAnimations({ subtree: true }).filter((animation) => animation.playState === 'running').length,
        ),
    )
    .toBeGreaterThan(0);
  await expect
    .poll(
      () =>
        page
          .locator('.hero-visual')
          .evaluate(
            (element) =>
              element.getAnimations({ subtree: true }).filter((animation) => animation.playState === 'running').length,
          ),
      { timeout: 6000 },
    )
    .toBe(0);
});
