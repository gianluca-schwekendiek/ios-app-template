import { expect, test } from './fixtures';

const routes = [
  { path: '/', heading: 'Aufgaben' },
  { path: '/new', heading: 'Neue Aufgabe' },
  { path: '/settings', heading: 'Einstellungen' },
  { path: '/task/gibt-es-nicht', heading: 'Aufgabe nicht gefunden' },
  { path: '/gibt/es/nicht', heading: 'Seite nicht gefunden' },
];

for (const { path, heading } of routes) {
  test(`${path} lädt fehlerfrei`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByRole('heading', { name: heading, exact: true })).toBeVisible();
  });
}
