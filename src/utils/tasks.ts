export type Task = {
  id: string;
  title: string;
  done: boolean;
  createdAt: number;
};

export const MAX_TITLE_LENGTH = 120;

export type TitleError = 'empty' | 'too-long';

/** Entfernt Rand-Leerzeichen und fasst Leerraum samt Zeilenumbrüchen zusammen. */
export function normalizeTitle(input: string): string {
  return input.replace(/\s+/g, ' ').trim();
}

export function validateTitle(input: string): TitleError | null {
  const title = normalizeTitle(input);
  if (title.length === 0) return 'empty';
  if (title.length > MAX_TITLE_LENGTH) return 'too-long';
  return null;
}

/** Offene Aufgaben zuerst, innerhalb jeder Gruppe die neuesten oben. */
export function sortTasks(tasks: readonly Task[]): Task[] {
  return [...tasks].sort((a, b) => Number(a.done) - Number(b.done) || b.createdAt - a.createdAt);
}

export function countOpen(tasks: readonly Task[]): number {
  return tasks.filter((task) => !task.done).length;
}

export function formatOpenCount(count: number): string {
  if (count === 0) return 'Alles erledigt';
  return count === 1 ? '1 offene Aufgabe' : `${count} offene Aufgaben`;
}

function isTask(value: unknown): value is Task {
  if (typeof value !== 'object' || value === null) return false;
  const task = value as Record<string, unknown>;
  return (
    typeof task.id === 'string' &&
    typeof task.title === 'string' &&
    typeof task.done === 'boolean' &&
    typeof task.createdAt === 'number'
  );
}

/** Verwirft beschädigte Einträge, statt die App beim Start abstürzen zu lassen. */
export function parseStoredTasks(value: unknown): Task[] {
  return Array.isArray(value) ? value.filter(isTask) : [];
}
