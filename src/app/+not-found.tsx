import { Link } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { EmptyState } from '@/components/empty-state';
import { colors } from '@/theme/colors';
import { minTouchTarget } from '@/theme/layout';

export default function NotFoundScreen() {
  return (
    <View style={styles.container}>
      <EmptyState
        icon="unknown"
        title="Seite nicht gefunden"
        message="Diesen Link gibt es in der App nicht."
      />
      <Link href="/" replace style={styles.link}>
        Zu den Aufgaben
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  link: {
    color: colors.tint,
    fontSize: 17,
    lineHeight: minTouchTarget,
  },
});
