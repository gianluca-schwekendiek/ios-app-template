import { StyleSheet, Text, View } from 'react-native';

import { Icon, type IconName } from '@/components/icon';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/layout';

type EmptyStateProps = { icon: IconName; title: string; message: string };

export function EmptyState({ icon, title, message }: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <Icon name={icon} size={48} color={colors.secondaryLabel} />
      <Text role="heading" style={styles.title}>
        {title}
      </Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', gap: spacing.sm, padding: spacing.xxl },
  title: { color: colors.label, fontSize: 20, fontWeight: '600', textAlign: 'center' },
  message: { color: colors.secondaryLabel, fontSize: 15, textAlign: 'center' },
});
