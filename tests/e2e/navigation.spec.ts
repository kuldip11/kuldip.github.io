import { expect, test } from '@playwright/test';

test('anchor navigation follows scrolling and returns from depth pages', async ({ page }) => {
  await page.goto('/');
  const navigation = page.getByRole('navigation', { name: 'Main navigation' });
  await expect(navigation.getByRole('link')).toHaveText(['Work', 'Experience', 'Contact']);
  for (const [name, id] of [
    ['Work', 'work'],
    ['Experience', 'experience'],
    ['Contact', 'contact'],
  ]) {
    await navigation.getByRole('link', { name, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`#${id}$`));
    await expect(navigation.getByRole('link', { name, exact: true })).toHaveAttribute('aria-current', 'location');
  }
  await page.goto('/work/servora');
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Experience' }).click();
  await expect(page).toHaveURL(/\/#experience$/);
  await expect(page.locator('#experience')).toBeInViewport();
});

test('mobile navigation supports keyboard and closes after selection', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/');
  const button = page.getByRole('button', { name: 'Open navigation menu' });
  await button.click();
  const mobile = page.getByRole('navigation', { name: 'Mobile navigation' });
  await expect(mobile.getByRole('link', { name: 'Work' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(button).toBeFocused();
  await button.click();
  await mobile.getByRole('link', { name: 'Contact' }).click();
  await expect(mobile).toBeHidden();
  await expect(page).toHaveURL(/#contact$/);
});
