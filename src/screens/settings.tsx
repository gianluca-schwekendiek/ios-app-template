import { Button, FieldGroup, Host, Picker, Row, Spacer, Switch, Text } from '@expo/ui';
import Constants from 'expo-constants';

import { useSettingsStore } from '@/stores/settings-store';
import { useTasksStore } from '@/stores/tasks-store';
import { colors } from '@/theme/colors';
import { confirmDestructive } from '@/utils/confirm';

/** Beispiel für Expo UI: auf iOS ein echtes SwiftUI-Formular. */
export function SettingsScreen() {
  const { appearance, hideCompleted, setAppearance, setHideCompleted } = useSettingsStore();
  const clearTasks = useTasksStore((state) => state.clear);

  return (
    <Host style={{ flex: 1 }}>
      <FieldGroup>
        <FieldGroup.Section title="Darstellung">
          <Row alignment="center">
            <Text>Farbschema</Text>
            <Spacer flexible />
            <Picker
              accessibilityLabel="Farbschema"
              testID="appearance"
              selectedValue={appearance}
              onValueChange={setAppearance}>
              <Picker.Item label="System" value="system" />
              <Picker.Item label="Hell" value="light" />
              <Picker.Item label="Dunkel" value="dark" />
            </Picker>
          </Row>
        </FieldGroup.Section>
        <FieldGroup.Section title="Aufgaben">
          <Switch
            label="Erledigte ausblenden"
            testID="hide-completed"
            value={hideCompleted}
            onValueChange={setHideCompleted}
          />
          <Button
            variant="text"
            testID="clear-tasks"
            onPress={() =>
              confirmDestructive({
                title: 'Alle Aufgaben löschen?',
                message: 'Das lässt sich nicht rückgängig machen.',
                confirmLabel: 'Alle löschen',
                onConfirm: clearTasks,
              })
            }>
            <Text textStyle={{ color: colors.destructive }}>Alle Aufgaben löschen</Text>
          </Button>
        </FieldGroup.Section>
        <FieldGroup.Section title="Info">
          <Text>{`Version ${Constants.expoConfig?.version ?? 'unbekannt'}`}</Text>
        </FieldGroup.Section>
      </FieldGroup>
    </Host>
  );
}
