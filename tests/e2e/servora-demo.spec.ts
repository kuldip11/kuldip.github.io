import { expect, test } from '@playwright/test';

test('Servora guest keeps chosen options and cart state through the demo journey', async ({ page }) => {
  await page.goto('/work/servora');
  await page.getByRole('link', { name: 'Try interactive demo' }).click();
  await expect(page).toHaveURL(/#interactive-demo$/);
  const guest = page.getByRole('tabpanel', { name: 'Customer Ordering' });
  const search = guest.getByRole('searchbox');
  await search.fill('cold brew');
  await expect(guest.getByRole('button', { name: /cappuccino/i })).toHaveCount(0);
  await guest.getByRole('button', { name: /cold brew/i }).click();
  await guest.getByRole('radio', { name: /large/i }).check();
  await guest.getByRole('checkbox', { name: /oat milk/i }).check();
  await guest.getByRole('button', { name: 'Increase quantity' }).click();
  await guest.getByRole('button', { name: 'Add to order · ₹398' }).click();
  await expect(guest.getByText('Large · Oat milk')).toBeVisible();
  await expect(guest.getByRole('heading', { name: 'Your order' })).toBeFocused();

  await page.getByRole('tab', { name: 'Waiter', exact: true }).click();
  await page.getByRole('tab', { name: 'Customer Ordering' }).click();
  await expect(guest.getByText('Large · Oat milk')).toBeVisible();
  await guest.getByRole('button', { name: 'Send order to kitchen' }).click();
  await expect(guest.getByText('2 × Cold Brew')).toBeVisible();
  await guest.getByRole('button', { name: 'Call waiter' }).click();
  await expect(guest.getByRole('status')).toHaveText('Call waiter request sent');

  await guest.getByRole('button', { name: 'Reset demo' }).click();
  await expect(guest.getByRole('searchbox')).toBeVisible();
});

test('Servora role demos operate by keyboard and fit a narrow viewport', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/work/servora#interactive-demo');
  const guests = page.getByRole('tab', { name: 'Customer Ordering' });
  await expect(guests).toHaveAttribute('aria-selected', 'true');
  await guests.focus();
  await page.keyboard.press('ArrowRight');

  const waiter = page.getByRole('tabpanel', { name: 'Waiter', exact: true });
  await expect(page.getByRole('tab', { name: 'Waiter', exact: true })).toBeFocused();
  await waiter.getByRole('button', { name: 'Start new order' }).click();
  await waiter.getByRole('button', { name: /butter chicken/i }).click();
  await waiter.getByRole('button', { name: /review order/i }).click();
  await waiter.getByRole('button', { name: /send to kitchen/i }).click();
  await expect(waiter.getByRole('status')).toContainText('Demo order for T8 sent to the kitchen.');

  await page.getByRole('tab', { name: 'Kitchen Display' }).click();
  const kitchen = page.getByRole('tabpanel', { name: 'Kitchen Display' });
  await kitchen
    .getByRole('region', { name: 'New', exact: true })
    .getByRole('button', { name: 'Start cooking' })
    .click();
  const preparing = kitchen.getByRole('region', { name: 'In Prep' }).locator('article').filter({ hasText: '#1048' });
  await preparing.getByRole('button', { name: 'Mark ready' }).click();
  await expect(kitchen.getByRole('region', { name: 'Ready', exact: true })).toContainText('#1048');

  await page.getByRole('tab', { name: 'Management & POS' }).click();
  const pos = page.getByRole('tabpanel', { name: 'Management & POS' });
  await pos.getByRole('combobox', { name: 'Branch', exact: true }).selectOption('Mumbai 1');
  await expect(pos.getByText('#1046', { exact: true })).toHaveCount(0);
  await pos.getByRole('button', { name: 'Mark ready', exact: true }).click();
  await expect(pos.getByRole('status')).toContainText('#1048 moved to Ready.');
  await expect
    .poll(() => pos.evaluate((element) => ({ width: element.clientWidth, content: element.scrollWidth })))
    .toEqual(await pos.evaluate((element) => ({ width: element.clientWidth, content: element.clientWidth })));
});
