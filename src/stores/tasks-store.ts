import 'expo-sqlite/localStorage/install';

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { normalizeTitle, parseStoredTasks, validateTitle, type Task } from '@/utils/tasks';

type TasksState = {
  tasks: Task[];
  add: (title: string) => void;
  rename: (id: string, title: string) => void;
  toggle: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
};

function createId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export const useTasksStore = create<TasksState>()(
  persist(
    (set) => {
      const update = (id: string, change: (task: Task) => Task) =>
        set(({ tasks }) => ({
          tasks: tasks.map((task) => (task.id === id ? change(task) : task)),
        }));

      return {
        tasks: [],
        add: (input) => {
          if (validateTitle(input)) return;
          const title = normalizeTitle(input);
          set(({ tasks }) => ({
            tasks: [...tasks, { id: createId(), title, done: false, createdAt: Date.now() }],
          }));
        },
        rename: (id, input) => {
          if (validateTitle(input)) return;
          update(id, (task) => ({ ...task, title: normalizeTitle(input) }));
        },
        toggle: (id) => update(id, (task) => ({ ...task, done: !task.done })),
        remove: (id) => set(({ tasks }) => ({ tasks: tasks.filter((task) => task.id !== id) })),
        clear: () => set({ tasks: [] }),
      };
    },
    {
      name: 'tasks',
      version: 1,
      storage: createJSONStorage(() => localStorage),
      partialize: ({ tasks }) => ({ tasks }),
      merge: (persisted, current) => ({
        ...current,
        tasks: parseStoredTasks((persisted as { tasks?: unknown } | undefined)?.tasks),
      }),
    }
  )
);
