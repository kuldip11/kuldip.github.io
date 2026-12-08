import { expect, test } from '@playwright/test';

const publicRoutes = [
  '/',
  '/projects',
  '/projects/servora',
  '/about',
  '/resume',
  '/articles',
  '/articles/react-monorepo-shared-contracts-not-shared-everything',
] as const;

test.describe('Accessibility basics', () => {
  for (const route of publicRoutes) {
    test(`${route} has one visible h1, one main landmark and no duplicate ids`, async ({ page }) => {
      await page.goto(route);

      const headings = page.getByRole('heading', { level: 1 });
      await expect(headings).toHaveCount(1);
      await expect(headings).toBeVisible();
      await expect(page.getByRole('main')).toHaveCount(1);

      const duplicateIds = await page.evaluate(() => {
        const counts = new Map<string, number>();
        for (const element of document.querySelectorAll<HTMLElement>('[id]')) {
          counts.set(element.id, (counts.get(element.id) ?? 0) + 1);
        }
        return [...counts.entries()].filter(([, count]) => count > 1);
      });

      expect(duplicateIds).toEqual([]);
    });
  }

  test('skip link targets and focuses the main content', async ({ page }) => {
    await page.goto('/');

    const skipLink = page.getByRole('link', { name: /skip to content/i });
    await expect(skipLink).toHaveAttribute('href', '#main-content');

    await page.keyboard.press('Tab');
    await expect(skipLink).toBeFocused();
    await skipLink.press('Enter');
    await expect(page.locator('#main-content')).toBeFocused();
  });

  test('all images expose alt attributes on primary routes', async ({ page }) => {
    for (const route of publicRoutes) {
      await page.goto(route);
      const images = page.locator('img');
      const count = await images.count();

      for (let index = 0; index < count; index += 1) {
        await expect(images.nth(index)).toHaveAttribute('alt');
      }
    }
  });

  test('external links using new tabs are protected', async ({ page }) => {
    await page.goto('/projects/servora');

    const externalLinks = page.locator('a[target="_blank"]');
    const count = await externalLinks.count();

    for (let index = 0; index < count; index += 1) {
      await expect(externalLinks.nth(index)).toHaveAttribute('rel', /noopener|noreferrer/);
    }
  });

  test('mobile navigation traps focus, closes with Escape and restores focus', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    const trigger = page.getByRole('button', { name: 'Open navigation menu' });
    await trigger.focus();
    await trigger.press('Enter');

    const drawer = page.getByRole('navigation', { name: 'Mobile main navigation' });
    await expect(drawer).toBeVisible();
    await expect(page.locator('button[aria-controls="mobile-navigation-drawer"]')).toBeHidden();

    const closeButton = page.getByRole('button', { name: 'Close navigation menu' });
    await expect(closeButton).toBeFocused();

    await page.keyboard.press('Shift+Tab');
    const activeElementWithinDrawer = await page.evaluate(() => {
      const drawerElement = document.querySelector('#mobile-navigation-drawer');
      return Boolean(drawerElement?.contains(document.activeElement));
    });
    expect(activeElementWithinDrawer).toBeTruthy();

    await page.keyboard.press('Escape');
    await expect(drawer).toBeHidden();
    await expect(trigger).toBeFocused();

    await trigger.click();
    await closeButton.click();
    await expect(drawer).toBeHidden();
    await expect(trigger).toBeFocused();
  });

  test('mobile navigation covers the phone viewport and only scrolls when its content needs room', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await page.evaluate(() => window.scrollTo(0, 300));
    const pageScroll = await page.evaluate(() => window.scrollY);
    await page.getByRole('button', { name: 'Open navigation menu' }).evaluate((button: HTMLButtonElement) => {
      button.click();
    });

    const drawer = page.getByRole('complementary', { name: 'Mobile navigation' });
    await expect(drawer).toBeVisible();
    expect(await drawer.boundingBox()).toEqual({ x: 0, y: 0, width: 390, height: 844 });
    expect(await drawer.evaluate((element) => element.scrollHeight)).toBe(844);
    await page.mouse.move(200, 780);
    await page.mouse.wheel(0, 600);
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(pageScroll);

    await page.setViewportSize({ width: 390, height: 350 });
    const download = drawer.getByRole('link', { name: 'Download résumé' });
    await download.scrollIntoViewIfNeeded();
    await expect(download).toBeInViewport();
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(pageScroll);
  });

  test('mobile chat fills the viewport with a single composer focus indicator', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 720 });
    await page.goto('/');

    const launcher = page.getByRole('button', { name: 'Open portfolio assistant' });
    await launcher.click();
    const chat = page.getByRole('dialog', { name: 'Portfolio assistant' });
    await expect(chat).toBeFocused();
    await expect(chat).toHaveAttribute('aria-modal', 'true');
    expect(await chat.boundingBox()).toEqual({ x: 0, y: 0, width: 390, height: 720 });

    const input = chat.getByRole('textbox');
    await input.focus();
    await expect(input).toHaveCSS('outline-style', 'none');
    await expect(chat.locator('form')).not.toHaveCSS('box-shadow', 'none');

    await chat.getByRole('button', { name: 'Close portfolio assistant' }).click();
    await expect(chat).toBeHidden();
    await expect(launcher).toBeFocused();
  });
});
