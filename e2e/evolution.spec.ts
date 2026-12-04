import { expect, test } from '@playwright/test';

test.setTimeout(60_000);

test.describe('component evolution interactions', () => {
  test('runs commands from the command bar and its overflow', async ({ page }) => {
    await page.goto('/components/navigation');

    const toolbar = page.getByRole('toolbar', { name: 'Document actions' });
    await expect(toolbar).toBeVisible({ timeout: 15_000 });

    await toolbar.getByRole('button', { name: 'Save' }).click();
    await expect(page.getByText('Last command: Save').first()).toBeVisible();

    await toolbar.getByRole('button', { name: 'More actions' }).click();

    const menu = page.getByRole('menu', { name: 'More actions' });
    await expect(menu).toBeVisible();
    await menu.getByRole('menuitem', { name: 'Redo' }).click();
    await expect(page.getByText('Last command: Redo').first()).toBeVisible();
  });

  test('navigates the application menu with the keyboard', async ({ page }) => {
    await page.goto('/components/navigation');

    const menubar = page.getByRole('menubar', { name: 'Application menu', exact: true });
    const file = menubar.getByRole('menuitem', { name: 'File' });

    await file.focus();
    await page.keyboard.press('ArrowDown');

    const menu = page.getByRole('menu');
    await expect(menu).toBeVisible();
    await expect(menu.getByRole('menuitem', { name: 'New' })).toBeFocused();

    await page.keyboard.press('Enter');
    await expect(page.getByText('Last action: New document')).toBeVisible();
  });

  test('closes only the topmost nested overlay on Escape', async ({ page }) => {
    await page.goto('/components/overlays');

    await page.getByRole('button', { name: 'Open layered dialog' }).click();
    await expect(page.getByRole('dialog', { name: 'Outer layer' })).toBeVisible();

    await page.getByRole('button', { name: 'Open nested dialog' }).click();
    await expect(page.getByRole('dialog', { name: 'Nested layer' })).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog', { name: 'Nested layer' })).toHaveCount(0);
    await expect(page.getByRole('dialog', { name: 'Outer layer' })).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog', { name: 'Outer layer' })).toHaveCount(0);
  });

  test('records, reopens and clears command palette recents', async ({ page }) => {
    await page.goto('/components/overlays');

    await page.getByRole('button', { name: 'Open palette with recents' }).click();
    const palette = page.getByRole('dialog', { name: 'Command palette' });
    await expect(palette).toBeVisible();

    await page.getByRole('option', { name: 'Open profile' }).click();
    await expect(page.getByText('1 recent action(s)')).toBeVisible();

    await page.getByRole('button', { name: 'Open palette with recents' }).click();
    const recent = page.getByRole('group', { name: 'Recent' });
    await expect(recent.getByRole('option', { name: 'Open profile' })).toBeVisible();
    await expect(page.getByRole('option', { name: 'Delete workspace' })).toBeDisabled();

    await page.getByRole('button', { name: 'Clear recent commands' }).click();
    await expect(page.getByText('No recents recorded')).toBeVisible();
  });
});
