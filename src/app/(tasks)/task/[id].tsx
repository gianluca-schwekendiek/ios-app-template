import { router, useLocalSearchParams } from 'expo-router';

import { EmptyState } from '@/components/empty-state';
import { TaskForm } from '@/screens/tasks/task-form';
import { useTasksStore } from '@/stores/tasks-store';

export default function EditTaskScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const task = useTasksStore((state) => state.tasks.find((item) => item.id === id));
  const rename = useTasksStore((state) => state.rename);
  const remove = useTasksStore((state) => state.remove);

  if (!task) {
    return (
      <EmptyState
        icon="unknown"
        title="Aufgabe nicht gefunden"
        message="Sie wurde vermutlich schon gelöscht."
      />
    );
  }

  return (
    <TaskForm
      initialTitle={task.title}
      submitLabel="Sichern"
      onSubmit={(title) => {
        rename(task.id, title);
        router.dismissTo('/');
      }}
      onDelete={() => {
        router.dismissTo('/');
        remove(task.id);
      }}
    />
  );
}
