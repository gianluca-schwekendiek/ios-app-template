import { test as base, expect, type Page } from '@playwright/test';

/** Lässt jeden Test scheitern, sobald die Seite einen Fehler wirft oder protokolliert. */
export const test = base.extend<{ failOnPageErrors: void }>({
  failOnPageErrors: [
    async ({ page }, use) => {
      const errors: string[] = [];
      page.on('pageerror', (error) => errors.push(error.message));
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(message.text());
      });
      await use();
      expect(errors).toEqual([]);
    },
    { auto: true },
  ],
});

export { expect };

export async function addTask(page: Page, title: string) {
  await page.getByRole('link', { name: 'Aufgabe hinzufügen' }).click();
  await page.getByRole('textbox', { name: 'Titel' }).fill(title);
  await page.getByRole('button', { name: 'Hinzufügen' }).click();
  await expect(page.getByRole('link', { name: `${title} bearbeiten` })).toBeVisible();
}
