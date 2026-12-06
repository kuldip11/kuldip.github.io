import { expect, test } from '@playwright/test';

const headings = ['Complex products. Clear interfaces.', 'The work behind the claims.', 'Tools I’ve shipped with.'];

test('headings retain spaces, cards have one link, and portrait is responsive', async ({ page }) => {
  await page.goto('/');
  for (const name of headings) await expect(page.getByRole('heading', { name, exact: true })).toBeVisible();
  await expect(
    page.getByRole('img', { name: 'Kuldip Kumar Sah, Senior Frontend Engineer', exact: true }),
  ).toHaveAttribute('sizes', /260px/);
  for (const card of await page.locator('.pitch-work-card').all()) await expect(card.locator('a')).toHaveCount(1);
  expect(await page.locator('h1').textContent()).toBe(
    'Senior Frontend Engineer building complex React and Next.js products: banking onboarding, enterprise workflows and multi-tenant SaaS.',
  );
});

test('work card hover keeps the link under the pointer at its bottom edge', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1050 });
  await page.goto('/');
  const card = page.locator('.pitch-work-card').first();
  await card.evaluate((element) => element.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await expect(card).toHaveAttribute('data-in-view', 'true');
  await expect(card).toHaveCSS('opacity', '1');
  await expect(card).toHaveCSS('transform', 'none');

  const box = (await card.boundingBox())!;
  const x = box.x + box.width / 2;
  const y = Math.floor(box.y + box.height - 2);
  await card.evaluate((element) => {
    element.addEventListener('pointerleave', () => element.setAttribute('data-left-card', 'true'), { once: true });
  });
  await page.mouse.move(x, y);
  await expect(card.locator('.work-card-indicator')).not.toHaveCSS('transform', 'none');
  await expect(card).not.toHaveAttribute('data-left-card', 'true');
  expect(await card.boundingBox()).toEqual(box);
  await page.mouse.click(x, y);
  await expect(page).toHaveURL(/\/work\/kotak-811$/);
});

test('skip link is offscreen until keyboard focus; anchors clear sticky header', async ({ page }) => {
  await page.goto('/');
  const skip = page.getByRole('link', { name: 'Skip to content' });
  expect((await skip.boundingBox())!.y + (await skip.boundingBox())!.height).toBeLessThan(0);
  await page.keyboard.press('Tab');
  await expect(skip).toBeFocused();
  expect((await skip.boundingBox())!.y).toBeGreaterThanOrEqual(0);
  await skip.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();
  for (const [name, id] of [
    ['Work', 'work'],
    ['Experience', 'experience'],
    ['Contact', 'contact'],
  ]) {
    await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name, exact: true }).click();
    await expect
      .poll(async () => {
        const h = await page.locator(`#${id} h2`).boundingBox();
        const header = await page.locator('.pitch-header').boundingBox();
        return h!.y >= header!.y + header!.height;
      })
      .toBe(true);
  }
});

test('reduced motion is static and print excludes navigation', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.waitForTimeout(750);
  const moving = await page.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running').length);
  expect(moving).toBe(0);
  await expect(page.locator('.pitch-proof .count-value')).toHaveText(['40%', '90+', '6', '50+']);
  const transforms = await page
    .locator('.hero-proof-chip,.motion-reveal')
    .evaluateAll((elements) => elements.map((e) => getComputedStyle(e).transform));
  expect(transforms.every((t) => t === 'none')).toBe(true);
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('.pitch-header')).toBeHidden();
  await expect(page.locator('.skip-link')).toBeHidden();
  expect(
    await page
      .locator('.pitch-work-card')
      .first()
      .evaluate((e) => getComputedStyle(e).breakInside),
  ).toBe('avoid');
});

test('new visuals and client-safe diagrams have no console or hydration errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  for (const route of ['/', '/work/kotak-811', '/work/assivo', '/work/servora', '/work/homesharp-terrasharp']) {
    await page.goto(route);
    if (route.startsWith('/work/') && !route.includes('servora')) await expect(page.locator('main img')).toHaveCount(0);
  }
  expect(errors).toEqual([]);
});

test('Servora diagram labels render at 12px or larger on desktop', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const [path, selector] of [
    ['/', '.servora-card-diagrams'],
    ['/work/servora', '.case-diagram-grid'],
  ]) {
    await page.goto(path);
    const labels = page.locator(`${selector} svg text`);
    await expect(labels.first()).toBeVisible();
    const sizes = await labels.evaluateAll((nodes) =>
      nodes.map((node) => {
        const scale = (node as SVGTextElement).getScreenCTM()?.a ?? 0;
        return Number.parseFloat(getComputedStyle(node).fontSize) * scale;
      }),
    );
    expect(Math.min(...sizes)).toBeGreaterThanOrEqual(12);
  }
});
