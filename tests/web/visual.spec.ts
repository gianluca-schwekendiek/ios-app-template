import { addTask, expect, test } from './fixtures';

// Referenzbilder bewusst ändern: npm run test:web -- --update-snapshots
for (const colorScheme of ['light', 'dark'] as const) {
  test.describe(`Aussehen (${colorScheme})`, () => {
    test.use({ colorScheme });

    test('Aufgabenliste', async ({ page }) => {
      await page.goto('/');
      await expect(page.getByText('Noch keine Aufgaben')).toBeVisible();
      await expect(page).toHaveScreenshot(`leer-${colorScheme}.png`);

      await addTask(page, 'Milch kaufen');
      await addTask(page, 'Ein Titel, der so lang ist, dass er auf dem iPhone umbrechen muss');
      await page.getByRole('checkbox', { name: 'Milch kaufen erledigt' }).click();
      await expect(page).toHaveScreenshot(`liste-${colorScheme}.png`);
    });

    test('Einstellungen', async ({ page }) => {
      await page.goto('/settings');
      await expect(page.getByText('Erledigte ausblenden')).toBeVisible();
      await expect(page).toHaveScreenshot(`einstellungen-${colorScheme}.png`);
    });
  });
}
