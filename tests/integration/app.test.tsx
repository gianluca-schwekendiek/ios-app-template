import { userEvent, within } from '@testing-library/react-native';
import { renderRouter, screen, testRouter } from 'expo-router/testing-library';

import { useSettingsStore } from '@/stores/settings-store';
import { useTasksStore } from '@/stores/tasks-store';

// Rendert die echten Routen aus src/app und prüft das Zusammenspiel von
// Navigation, Bildschirmen und Speicher.
const renderApp = (initialUrl = '/') => renderRouter('./src/app', { initialUrl });

beforeEach(() => {
  useTasksStore.getState().clear();
  useSettingsStore.setState({ appearance: 'system', hideCompleted: false });
});

it('führt vom leeren Zustand zur ersten Aufgabe', async () => {
  const user = userEvent.setup();
  await renderApp();
  expect(screen.getByText('Noch keine Aufgaben')).toBeOnTheScreen();

  await testRouter.push('/new');
  await user.type(screen.getByLabelText('Titel'), 'Milch kaufen');
  await user.press(screen.getByRole('button', { name: 'Hinzufügen' }));

  expect(screen).toHavePathname('/');
  expect(screen.getByText('Milch kaufen')).toBeOnTheScreen();
  expect(screen.getByText('1 offene Aufgabe')).toBeOnTheScreen();
});

it('hakt Aufgaben ab und blendet erledigte auf Wunsch aus', async () => {
  useTasksStore.getState().add('Milch kaufen');
  const user = userEvent.setup();
  await renderApp();

  const checkbox = screen.getByRole('checkbox', { name: 'Milch kaufen erledigt' });
  expect(checkbox).not.toBeChecked();
  await user.press(checkbox);
  expect(checkbox).toBeChecked();
  expect(screen.getByText('Alles erledigt')).toBeOnTheScreen();

  useSettingsStore.getState().setHideCompleted(true);
  await renderApp();
  expect(screen.queryByText('Milch kaufen')).not.toBeOnTheScreen();
});

it('öffnet eine Aufgabe per Deep Link und benennt sie um', async () => {
  useTasksStore.getState().add('Alter Titel');
  const [task] = useTasksStore.getState().tasks;
  const user = userEvent.setup();
  await renderApp(`/task/${task.id}`);

  const input = screen.getByLabelText('Titel');
  await user.clear(input);
  await user.type(input, 'Neuer Titel');
  await user.press(screen.getByRole('button', { name: 'Sichern' }));

  expect(screen).toHavePathname('/');
  expect(screen.getByText('Neuer Titel')).toBeOnTheScreen();
});

it('erklärt ungültige Deep Links, statt abzustürzen', async () => {
  await renderApp('/task/gibt-es-nicht');
  expect(screen.getByText('Aufgabe nicht gefunden')).toBeOnTheScreen();

  await renderApp('/gibt/es/nicht');
  expect(screen.getByText('Seite nicht gefunden')).toBeOnTheScreen();
});

it('zeigt die Einstellungen', async () => {
  await renderApp('/settings');
  expect(screen).toHavePathname('/settings');
  expect(within(screen.root!).getByTestId('hide-completed')).toBeOnTheScreen();
});
