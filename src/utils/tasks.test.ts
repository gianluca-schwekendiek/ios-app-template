import {
  MAX_TITLE_LENGTH,
  countOpen,
  formatOpenCount,
  normalizeTitle,
  parseStoredTasks,
  sortTasks,
  validateTitle,
  type Task,
} from './tasks';

const task = (overrides: Partial<Task>): Task => ({
  id: 'a',
  title: 'Aufgabe',
  done: false,
  createdAt: 0,
  ...overrides,
});

describe('normalizeTitle', () => {
  it('entfernt Rand-Leerzeichen und fasst Leerraum zusammen', () => {
    expect(normalizeTitle('  Milch \n  kaufen ')).toBe('Milch kaufen');
  });
});

describe('validateTitle', () => {
  it.each([
    ['', 'empty'],
    ['   \n', 'empty'],
    ['x', null],
    ['x'.repeat(MAX_TITLE_LENGTH), null],
    ['x'.repeat(MAX_TITLE_LENGTH + 1), 'too-long'],
    [`  ${'x'.repeat(MAX_TITLE_LENGTH)}  `, null],
  ])('bewertet %j mit %j', (input, expected) => {
    expect(validateTitle(input)).toBe(expected);
  });
});

describe('sortTasks', () => {
  it('stellt offene Aufgaben voran und sortiert neueste zuerst', () => {
    const tasks = [
      task({ id: 'alt', createdAt: 1 }),
      task({ id: 'erledigt', createdAt: 3, done: true }),
      task({ id: 'neu', createdAt: 2 }),
    ];

    expect(sortTasks(tasks).map(({ id }) => id)).toEqual(['neu', 'alt', 'erledigt']);
    expect(tasks[0].id).toBe('alt');
  });
});

describe('countOpen und formatOpenCount', () => {
  it('zählt nur offene Aufgaben', () => {
    expect(countOpen([task({}), task({ done: true })])).toBe(1);
  });

  it.each([
    [0, 'Alles erledigt'],
    [1, '1 offene Aufgabe'],
    [2, '2 offene Aufgaben'],
  ])('formatiert %i als "%s"', (count, expected) => {
    expect(formatOpenCount(count)).toBe(expected);
  });
});

describe('parseStoredTasks', () => {
  it('behält gültige Einträge und verwirft beschädigte', () => {
    const valid = task({ id: 'ok' });

    expect(parseStoredTasks([valid, null, 'text', { id: 1 }, { ...valid, done: 'ja' }])).toEqual([
      valid,
    ]);
  });

  it.each([undefined, null, 'kaputt', {}])('liefert für %j eine leere Liste', (value) => {
    expect(parseStoredTasks(value)).toEqual([]);
  });
});
