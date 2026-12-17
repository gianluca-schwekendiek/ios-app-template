import { FlatList, StyleSheet, Text, View } from 'react-native';

import { EmptyState } from '@/components/empty-state';
import { useSettingsStore } from '@/stores/settings-store';
import { useTasksStore } from '@/stores/tasks-store';
import { colors } from '@/theme/colors';
import { maxContentWidth, spacing } from '@/theme/layout';
import { countOpen, formatOpenCount, sortTasks } from '@/utils/tasks';

import { TaskRow } from './task-row';

export function TasksScreen() {
  const tasks = useTasksStore((state) => state.tasks);
  const toggle = useTasksStore((state) => state.toggle);
  const hideCompleted = useSettingsStore((state) => state.hideCompleted);

  const visibleTasks = sortTasks(hideCompleted ? tasks.filter((task) => !task.done) : tasks);

  return (
    <FlatList
      data={visibleTasks}
      keyExtractor={(task) => task.id}
      renderItem={({ item }) => <TaskRow task={item} onToggle={() => toggle(item.id)} />}
      ItemSeparatorComponent={Separator}
      ListHeaderComponent={
        tasks.length > 0 ? (
          <Text style={styles.summary}>{formatOpenCount(countOpen(tasks))}</Text>
        ) : undefined
      }
      ListEmptyComponent={
        tasks.length > 0 ? undefined : (
          <EmptyState
            icon="list"
            title="Noch keine Aufgaben"
            message="Tippe oben rechts auf das Plus, um deine erste Aufgabe anzulegen."
          />
        )
      }
      contentInsetAdjustmentBehavior="automatic"
      style={styles.list}
      contentContainerStyle={styles.content}
    />
  );
}

function Separator() {
  return <View style={styles.separator} />;
}

const styles = StyleSheet.create({
  list: { flex: 1, backgroundColor: colors.background },
  content: {
    width: '100%',
    maxWidth: maxContentWidth,
    alignSelf: 'center',
    padding: spacing.lg,
  },
  summary: {
    color: colors.secondaryLabel,
    fontSize: 15,
    fontVariant: ['tabular-nums'],
    paddingBottom: spacing.md,
  },
  separator: { height: spacing.sm },
});
