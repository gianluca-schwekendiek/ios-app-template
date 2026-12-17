import { addTask, expect, test } from './fixtures';

test('Aufgabe anlegen, abhaken, umbenennen und löschen', async ({ page }) => {
  await page.goto('/');
  await addTask(page, 'Milch kaufen');

  const checkbox = page.getByRole('checkbox', { name: 'Milch kaufen erledigt' });
  await checkbox.click();
  await expect(checkbox).toBeChecked();
  await expect(page.getByText('Alles erledigt')).toBeVisible();

  await page.getByRole('link', { name: 'Milch kaufen bearbeiten' }).click();
  await page.getByRole('textbox', { name: 'Titel' }).fill('Hafermilch kaufen');
  await page.getByRole('button', { name: 'Sichern' }).click();

  page.once('dialog', (dialog) => dialog.accept());
  await page.getByRole('link', { name: 'Hafermilch kaufen bearbeiten' }).click();
  await page.getByRole('button', { name: 'Aufgabe löschen' }).click();
  await expect(page.getByText('Noch keine Aufgaben')).toBeVisible();
});

test('Aufgaben und Einstellungen überstehen ein Neuladen', async ({ page }) => {
  await page.goto('/');
  await addTask(page, 'Offen');
  await addTask(page, 'Fertig');
  await page.getByRole('checkbox', { name: 'Fertig erledigt' }).click();
  await page.getByRole('link', { name: 'Einstellungen' }).click();
  await page.getByText('Erledigte ausblenden').click();

  await page.goto('/');

  await expect(page.getByText('Offen', { exact: true })).toBeVisible();
  await expect(page.getByText('Fertig', { exact: true })).toHaveCount(0);
});

test('Eingaben werden als Text angezeigt, nicht als HTML ausgeführt', async ({ page }) => {
  const title = '<img src=x onerror=alert(1)> 🧪 "Zitat"';
  await page.goto('/');
  await addTask(page, title);
  await expect(page.getByText(title, { exact: true })).toBeVisible();
});
