import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput } from 'react-native';

import { Button } from '@/components/button';
import { colors } from '@/theme/colors';
import { maxContentWidth, minTouchTarget, radius, spacing } from '@/theme/layout';
import { confirmDestructive } from '@/utils/confirm';
import { MAX_TITLE_LENGTH, validateTitle } from '@/utils/tasks';

type TaskFormProps = {
  initialTitle?: string;
  submitLabel: string;
  onSubmit: (title: string) => void;
  onDelete?: () => void;
};

export function TaskForm({ initialTitle = '', submitLabel, onSubmit, onDelete }: TaskFormProps) {
  const [title, setTitle] = useState(initialTitle);
  const error = validateTitle(title);

  const submit = () => {
    if (!error) onSubmit(title);
  };

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      keyboardShouldPersistTaps="handled"
      style={styles.scroll}
      contentContainerStyle={styles.content}>
      <TextInput
        autoFocus
        aria-label="Titel"
        testID="task-title"
        placeholder="Was ist zu tun?"
        placeholderTextColor={colors.secondaryLabel}
        value={title}
        onChangeText={setTitle}
        onSubmitEditing={submit}
        returnKeyType="done"
        style={styles.input}
      />
      {error === 'too-long' && (
        <Text role="alert" style={styles.error}>
          {`Höchstens ${MAX_TITLE_LENGTH} Zeichen`}
        </Text>
      )}
      <Button label={submitLabel} onPress={submit} disabled={error !== null} testID="task-submit" />
      {onDelete && (
        <Button
          label="Aufgabe löschen"
          variant="destructive"
          testID="task-delete"
          onPress={() =>
            confirmDestructive({
              title: 'Aufgabe löschen?',
              message: 'Das lässt sich nicht rückgängig machen.',
              confirmLabel: 'Löschen',
              onConfirm: onDelete,
            })
          }
        />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: colors.background },
  content: {
    width: '100%',
    maxWidth: maxContentWidth,
    alignSelf: 'center',
    gap: spacing.lg,
    padding: spacing.lg,
  },
  input: {
    minHeight: minTouchTarget + spacing.sm,
    paddingHorizontal: spacing.lg,
    color: colors.label,
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderCurve: 'continuous',
    fontSize: 17,
  },
  error: { color: colors.destructive, fontSize: 15 },
});
