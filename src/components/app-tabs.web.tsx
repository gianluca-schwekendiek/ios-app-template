import '@/global.css';

import { TabList, Tabs, TabSlot, TabTrigger, type TabTriggerSlotProps } from 'expo-router/ui';
import { Pressable, StyleSheet, Text } from 'react-native';

import { colors } from '@/theme/colors';
import { minTouchTarget, spacing } from '@/theme/layout';

/** Web-Vorschau: gleiche Struktur wie die native Tab-Leiste, ohne deren Glas-Effekt. */
export function AppTabs() {
  return (
    <Tabs style={styles.tabs}>
      <TabSlot style={styles.slot} />
      <TabList style={styles.list}>
        <TabTrigger name="(tasks)" href="/" asChild>
          <TabButton label="Aufgaben" />
        </TabTrigger>
        <TabTrigger name="settings" href="/settings" asChild>
          <TabButton label="Einstellungen" />
        </TabTrigger>
      </TabList>
    </Tabs>
  );
}

type TabButtonProps = Omit<TabTriggerSlotProps, 'ref' | 'children'> & { label: string };

function TabButton({ label, isFocused, ...props }: TabButtonProps) {
  return (
    <Pressable {...props} style={styles.button}>
      <Text style={[styles.label, isFocused && styles.labelFocused]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tabs: { flex: 1 },
  slot: { flex: 1 },
  list: {
    justifyContent: 'space-evenly',
    backgroundColor: colors.card,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.separator,
  },
  button: {
    flex: 1,
    minHeight: minTouchTarget + spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: { color: colors.secondaryLabel, fontSize: 13, fontWeight: '500' },
  labelFocused: { color: colors.tint, fontWeight: '700' },
});
