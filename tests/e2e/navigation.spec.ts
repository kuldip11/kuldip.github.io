import { expect, test } from '@playwright/test';

test.describe('Navigation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('navigates to primary portfolio routes from the global navigation', async ({ page }) => {
    const navigation = page.getByRole('navigation', { name: 'Main navigation' });

    await navigation.getByRole('link', { name: 'Projects' }).click();
    await expect(page).toHaveURL(/\/projects$/);

    await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Articles' }).click();
    await expect(page).toHaveURL(/\/articles$/);

    await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'About' }).click();
    await expect(page).toHaveURL(/\/about$/);

    await expect(page.getByRole('banner').getByRole('link', { name: 'Download résumé' })).toHaveAttribute(
      'href',
      '/resume.pdf',
    );
    await page
      .getByRole('navigation', { name: 'Footer navigation' })
      .getByRole('link', { name: 'Online résumé' })
      .click();
    await expect(page).toHaveURL(/\/resume$/);
  });

  test('detaches scroll animations when reduced motion changes during navigation', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    const progress = page.locator('[data-motion-progress]');
    const activeAnimations = () => progress.evaluate((element) => element.getAnimations().length);

    await expect.poll(activeAnimations).toBeGreaterThan(0);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect.poll(activeAnimations).toBe(0);

    await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Projects' }).click();
    await expect(page).toHaveURL(/\/projects$/);
    await expect(page.getByRole('main').getByRole('heading', { level: 1 })).toBeVisible();
    expect(errors).toEqual([]);
  });

  test('marks the active primary route', async ({ page }) => {
    await page.goto('/projects/servora');
    await expect(
      page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Projects' }),
    ).toHaveAttribute('aria-current', 'page');
  });
});
