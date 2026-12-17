import { Stack } from 'expo-router/stack';

import { AddTaskButton } from '@/components/add-task-button';

// Deep Links auf ein Sheet behalten die Liste als Rücksprungziel.
export const unstable_settings = { anchor: 'index' };

const sheetOptions = {
  presentation: 'formSheet' as const,
  sheetGrabberVisible: true,
  sheetAllowedDetents: [0.5, 1],
};

export default function TasksLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: 'Aufgaben',
          headerLargeTitle: true,
          headerTransparent: process.env.EXPO_OS === 'ios',
          headerRight: () => <AddTaskButton />,
        }}
      />
      <Stack.Screen name="new" options={{ ...sheetOptions, title: 'Neue Aufgabe' }} />
      <Stack.Screen name="task/[id]" options={{ ...sheetOptions, title: 'Aufgabe bearbeiten' }} />
    </Stack>
  );
}
