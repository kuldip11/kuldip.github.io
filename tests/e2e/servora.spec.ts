import { expect, test } from '@playwright/test';

import { servoraLinks } from '../../constants/data/projects/servora.constants';

test('Servora exposes the public apps and explains Concierge honestly', async ({ page }) => {
  await page.goto('/work/servora');
  await expect(page.getByRole('main')).toContainText('Solo project, pre-launch, deployed');
  await expect(page.getByRole('main')).toContainText('Servora Concierge');
  for (const link of servoraLinks.filter((item) => item.label !== 'API'))
    await expect(
      page.locator('.pitch-case-links').getByRole('link', { name: link.label, exact: true }),
    ).toHaveAttribute('href', link.href);
  await expect(page.getByRole('heading', { name: 'Related articles' })).toBeVisible();
});
