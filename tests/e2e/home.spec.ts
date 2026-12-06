import { expect, test } from '@playwright/test';

test.describe('Home page', () => {
  test('renders the main portfolio content', async ({ page }) => {
    await page.goto('/');

    await expect(
      page.getByRole('heading', {
        level: 1,
      }),
    ).toBeVisible();

    await expect(page.getByText('Senior Frontend Engineer', { exact: true }).first()).toBeVisible();

    await expect(page.getByRole('main')).toBeVisible();
  });

  test('shows portfolio sections', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('#work').getByText('Featured projects', { exact: true })).toBeVisible();
    await expect(page.locator('#experience').getByText('Experience snapshot', { exact: true })).toBeVisible();

    await expect(page.getByRole('heading', { name: 'What I do' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Notes from building these products' })).toBeVisible();
  });

  test('keeps hero chips visible and separate across responsive layouts', async ({ page }) => {
    await page.goto('/');
    const chips = page.getByTestId('hero-chips').locator('span');

    for (const width of [320, 360, 390, 520, 640, 768, 979, 980, 1023, 1024, 1280, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      const bounds = await chips.evaluateAll((elements) =>
        elements.map((element) => {
          const { left, right, top, bottom } = element.getBoundingClientRect();
          return { left, right, top, bottom };
        }),
      );
      expect(bounds).toHaveLength(3);
      for (const [index, box] of bounds.entries()) {
        expect(box.left).toBeGreaterThanOrEqual(0);
        expect(box.right).toBeLessThanOrEqual(width);
        for (const other of bounds.slice(index + 1)) {
          expect(
            box.right <= other.left || other.right <= box.left || box.bottom <= other.top || other.bottom <= box.top,
          ).toBe(true);
        }
      }
    }
  });

  test('shows profile image', async ({ page }) => {
    await page.goto('/');

    await expect(
      page.getByRole('img', {
        name: /Kuldip Kumar Sah/i,
      }),
    ).toBeVisible();
  });
});

test.describe('Portfolio assistant', () => {
  test('opens and exposes recruiter-focused prompts', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('button', { name: 'Open portfolio assistant' }).click();
    await expect(page.getByRole('dialog', { name: 'Portfolio assistant' })).toBeVisible();
    await expect(page.getByText('What makes Kuldip a strong Senior React Engineer?')).toBeVisible();
    await expect(page.getByRole('textbox', { name: "Message Kuldip's portfolio assistant" })).toBeFocused();
  });

  test('closes when clicking outside the assistant', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('button', { name: 'Open portfolio assistant' }).click();
    await expect(page.getByRole('dialog', { name: 'Portfolio assistant' })).toBeVisible();

    await page.getByRole('heading', { level: 1 }).click();
    await expect(page.getByRole('dialog', { name: 'Portfolio assistant' })).toBeHidden();
  });
});

test.describe('Mobile navigation', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('opens a right-side drawer and closes after navigation', async ({ page }) => {
    await page.goto('/');

    const menuButton = page.getByRole('button', { name: 'Open navigation menu' });
    await expect(menuButton).toBeVisible();
    await menuButton.click();

    const drawer = page.getByRole('complementary', { name: 'Mobile navigation' });
    await expect(drawer).toBeVisible();
    await expect(page.getByRole('navigation', { name: 'Mobile main navigation' })).toBeVisible();

    await page
      .getByRole('navigation', { name: 'Mobile main navigation' })
      .getByRole('link', { name: 'Projects' })
      .click();
    await expect(page).toHaveURL(/\/projects$/);
  });
});
