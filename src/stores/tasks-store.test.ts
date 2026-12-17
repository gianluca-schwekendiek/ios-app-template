import { useTasksStore } from './tasks-store';

const store = () => useTasksStore.getState();

beforeEach(() => {
  store().clear();
});

it('legt bereinigte Aufgaben an und ignoriert ungültige Titel', () => {
  store().add('  Milch   kaufen ');
  store().add('   ');

  expect(store().tasks).toEqual([expect.objectContaining({ title: 'Milch kaufen', done: false })]);
});

it('ändert nur die angesprochene Aufgabe', () => {
  store().add('A');
  store().add('B');
  const [a, b] = store().tasks;

  store().toggle(a.id);
  store().rename(a.id, 'A neu');
  store().rename(b.id, '   ');

  expect(store().tasks).toEqual([{ ...a, title: 'A neu', done: true }, b]);
});

it('entfernt eine einzelne Aufgabe', () => {
  store().add('A');
  store().add('B');

  store().remove(store().tasks[0].id);

  expect(store().tasks.map(({ title }) => title)).toEqual(['B']);
});

it('stellt gespeicherte Aufgaben nach einem Neustart wieder her', async () => {
  store().add('Bleibt erhalten');
  const saved = localStorage.getItem('tasks')!;
  store().clear();
  localStorage.setItem('tasks', saved);

  await useTasksStore.persist.rehydrate();

  expect(store().tasks.map(({ title }) => title)).toEqual(['Bleibt erhalten']);
});

it('übersteht beschädigte Speicherdaten', async () => {
  localStorage.setItem('tasks', JSON.stringify({ state: { tasks: [{ id: 1 }] }, version: 1 }));

  await useTasksStore.persist.rehydrate();

  expect(store().tasks).toEqual([]);
});
