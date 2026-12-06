import { expect, test } from '@playwright/test';

test('homepage gives a complete frontend pitch and ordered evidence', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('banking onboarding');
  await expect(page.locator('#top')).toContainText('Pune, India');
  await expect(page.locator('#top')).toContainText('Available immediately');
  await expect(page.locator('#top .pitch-actions a')).toHaveCount(2);
  await expect(page.locator('#work h3')).toHaveText([
    'Kotak 811',
    'Assivo',
    'Servora',
    'HomeSharp / TerraSharp',
    'TallyLite',
  ]);
  await expect(page.locator('#experience')).toContainText('Oct 2026');
  await expect(page.locator('#contact')).toContainText('Available immediately');
  await expect(page.getByRole('main')).not.toContainText('[FILL');
  await expect(page.locator('body')).not.toContainText('production-minded');
  await expect(page.locator('#approach')).toHaveCount(0);
});
