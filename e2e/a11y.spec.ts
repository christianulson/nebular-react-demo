import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { demoCatalog } from '../src/components/catalog/demo-catalog';

const pages = demoCatalog.filter((item) => item.a11y !== false).map((item) => item.path);

test.setTimeout(60_000);

for (const path of pages) {
  test(`has no critical accessibility violations on ${path}`, async ({ page }) => {
    await page.goto(path, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => (document.querySelector('#root')?.childElementCount ?? 0) > 0);
    await page.waitForTimeout(1000);

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();

    const violations = results.violations.map((violation) => ({
      id: violation.id,
      impact: violation.impact,
      nodes: violation.nodes.map((node) => ({
        target: node.target,
        html: node.html.slice(0, 180),
        summary: node.failureSummary
      }))
    }));

    expect(violations).toEqual([]);
  });
}
