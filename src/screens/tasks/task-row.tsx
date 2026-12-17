import * as Haptics from 'expo-haptics';
import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Icon } from '@/components/icon';
import { colors } from '@/theme/colors';
import { minTouchTarget, radius, spacing } from '@/theme/layout';
import type { Task } from '@/utils/tasks';

type TaskRowProps = { task: Task; onToggle: () => void };

export function TaskRow({ task, onToggle }: TaskRowProps) {
  const handleToggle = () => {
    if (process.env.EXPO_OS === 'ios') void Haptics.selectionAsync();
    onToggle();
  };

  return (
    <View style={styles.row}>
      <Pressable
        role="checkbox"
        aria-checked={task.done}
        aria-label={`${task.title} erledigt`}
        onPress={handleToggle}
        style={styles.checkbox}>
        <Icon
          name={task.done ? 'checked' : 'unchecked'}
          size={26}
          color={task.done ? colors.tint : colors.secondaryLabel}
        />
      </Pressable>
      <Link href={{ pathname: '/task/[id]', params: { id: task.id } }} asChild>
        <Pressable aria-label={`${task.title} bearbeiten`} style={styles.titleButton}>
          <Text style={[styles.title, task.done && styles.titleDone]}>{task.title}</Text>
        </Pressable>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderCurve: 'continuous',
  },
  checkbox: {
    minWidth: minTouchTarget + spacing.sm,
    minHeight: minTouchTarget + spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleButton: {
    flex: 1,
    minHeight: minTouchTarget + spacing.sm,
    justifyContent: 'center',
    paddingVertical: spacing.md,
    paddingRight: spacing.lg,
  },
  title: { color: colors.label, fontSize: 17 },
  titleDone: { color: colors.secondaryLabel, textDecorationLine: 'line-through' },
});
