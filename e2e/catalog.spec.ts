import { expect, test } from '@playwright/test';
import { demoCatalog, demoDocumentTitle } from '../src/components/catalog/demo-catalog';

test.describe('component catalog', () => {
  test('filters routes by search term and category', async ({ page }) => {
    await page.goto('/components/catalog');

    const search = page.getByRole('searchbox', { name: 'Search demo routes' });
    await expect(search).toBeVisible();
    await expect(
      page.getByRole('link', { name: 'E-commerce dashboard', exact: true })
    ).toBeVisible();

    await search.fill('gantt');

    await expect(page.getByRole('link', { name: 'Data views', exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'E-commerce dashboard', exact: true })).toHaveCount(
      0
    );
    await expect(page.getByRole('status').filter({ hasText: /route/ })).toContainText(
      '1 route match'
    );

    await search.fill('');
    await page.getByRole('button', { name: /^Charts \(/ }).click();

    await expect(page.getByRole('link', { name: 'Nebular charts', exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'E-commerce dashboard', exact: true })).toHaveCount(
      0
    );

    await search.fill('does-not-exist');

    await expect(page.getByText('No routes found')).toBeVisible();
  });

  test('navigates to the selected route', async ({ page }) => {
    await page.goto('/components/catalog');
    await page.getByRole('link', { name: 'File explorer', exact: true }).click();

    await expect(page).toHaveURL(/\/components\/file-explorer$/);
    await expect(page.getByRole('listbox', { name: 'Demo file explorer' })).toBeVisible();
  });
});

const consolePages = demoCatalog.filter((item) => item.console !== false);

for (const item of consolePages) {
  test(`sets the title and logs no page errors on ${item.path}`, async ({ page }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (error) => pageErrors.push(error.message));

    await page.goto(item.path);
    await page.waitForFunction(() => (document.querySelector('#root')?.childElementCount ?? 0) > 0);

    await expect(page).toHaveTitle(demoDocumentTitle(item.path));
    expect(pageErrors).toEqual([]);
  });
}
