import { AxeBuilder } from '@axe-core/playwright';

import { addTask, expect, test } from './fixtures';

const MIN_TOUCH_TARGET = 44;

for (const colorScheme of ['light', 'dark'] as const) {
  test.describe(`Barrierefreiheit (${colorScheme})`, () => {
    test.use({ colorScheme });

    for (const path of ['/', '/new', '/settings']) {
      test(`${path} erfüllt WCAG 2.2 AA`, async ({ page }) => {
        await page.goto('/');
        await addTask(page, 'Milch kaufen');
        await page.goto(path);
        await expect(page.getByRole('heading').first()).toBeVisible();

        const { violations } = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
          .analyze();

        expect(
          violations.map(({ id, nodes }) => ({ id, nodes: nodes.map(({ html }) => html) }))
        ).toEqual([]);
      });
    }
  });
}

test('Bedienelemente sind mindestens 44 × 44 pt groß', async ({ page }) => {
  await page.goto('/');
  await addTask(page, 'Milch kaufen');

  const controls = page.locator('a:visible, button:visible, [role=checkbox]:visible');
  for (const control of await controls.all()) {
    const box = (await control.boundingBox())!;
    const label = (await control.getAttribute('aria-label')) ?? (await control.textContent());
    expect
      .soft(Math.min(box.width, box.height), `${label}`)
      .toBeGreaterThanOrEqual(MIN_TOUCH_TARGET);
  }
});
