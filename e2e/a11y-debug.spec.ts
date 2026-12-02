import { test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('debug a11y', async ({ page }) => {
  await page.goto('/iot-dashboard', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => (document.querySelector('#root')?.childElementCount ?? 0) > 0);
  await page.waitForTimeout(1000);
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();
  console.log(
    JSON.stringify(
      results.violations.map((v) => ({
        id: v.id,
        nodes: v.nodes.map((n) => ({ target: n.target, html: n.html }))
      })),
      null,
      2
    )
  );
});
