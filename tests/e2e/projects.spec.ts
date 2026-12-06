import { expect, test } from '@playwright/test';

const studies = [
  ['kotak-811', 'Kotak 811'],
  ['assivo', 'Assivo'],
  ['servora', 'Servora'],
  ['homesharp-terrasharp', 'HomeSharp / TerraSharp'],
  ['tallylite', 'TallyLite'],
];
for (const [slug, name] of studies) {
  test(`${name} has a complete case-study page without placeholders`, async ({ page }) => {
    await page.goto(`/work/${slug}`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(name);
    for (const heading of ['Snapshot', 'The problem', 'What I did', 'Architecture / approach', 'Result'])
      await expect(page.getByRole('heading', { name: heading, exact: true })).toBeVisible();
    await expect(page.getByRole('main')).not.toContainText('[FILL');
    await expect(page.getByRole('main')).not.toContainText(/\+91|6296505418/);
  });
}

test('legacy URLs redirect permanently and unknown studies return 404', async ({ request }) => {
  for (const [old, target] of [
    ['/about', '/'],
    ['/projects', '/#work'],
    ['/resume', '/resume.pdf'],
    ['/projects/servora', '/work/servora'],
    ['/projects/tallylite', '/work/tallylite'],
  ]) {
    const response = await request.get(old, { maxRedirects: 0 });
    expect(response.status()).toBe(308);
    expect(response.headers().location).toBe(target);
  }
  expect((await request.get('/work/not-real')).status()).toBe(404);
});
