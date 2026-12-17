import { router } from 'expo-router';

import { TaskForm } from '@/screens/tasks/task-form';
import { useTasksStore } from '@/stores/tasks-store';

export default function NewTaskScreen() {
  const add = useTasksStore((state) => state.add);

  return (
    <TaskForm
      submitLabel="Hinzufügen"
      onSubmit={(title) => {
        add(title);
        router.dismissTo('/');
      }}
    />
  );
}
