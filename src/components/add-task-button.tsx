import { Link } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';

import { Icon } from '@/components/icon';
import { colors } from '@/theme/colors';
import { minTouchTarget } from '@/theme/layout';

export function AddTaskButton() {
  return (
    <Link href="/new" asChild>
      <Pressable aria-label="Aufgabe hinzufügen" testID="add-task" style={styles.button}>
        <Icon name="add" size={22} color={colors.tint} />
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  button: {
    width: minTouchTarget,
    height: minTouchTarget,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
