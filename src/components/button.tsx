import { Pressable, StyleSheet, Text } from 'react-native';

import { colors } from '@/theme/colors';
import { minTouchTarget, radius, spacing } from '@/theme/layout';

type ButtonProps = {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'destructive';
  disabled?: boolean;
  testID?: string;
};

export function Button({ label, onPress, variant = 'primary', disabled, testID }: ButtonProps) {
  return (
    <Pressable
      role="button"
      disabled={disabled}
      onPress={onPress}
      testID={testID}
      style={({ pressed }) => [
        styles.button,
        variant === 'primary' && (disabled ? styles.primaryDisabled : styles.primary),
        pressed && styles.pressed,
      ]}>
      <Text
        style={[
          styles.label,
          variant === 'destructive' && styles.destructiveLabel,
          disabled && styles.disabledLabel,
        ]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: minTouchTarget + spacing.xs,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.lg,
    borderCurve: 'continuous',
    paddingHorizontal: spacing.lg,
  },
  primary: { backgroundColor: colors.tint },
  primaryDisabled: { backgroundColor: colors.fill },
  pressed: { opacity: 0.7 },
  label: { color: colors.onTint, fontSize: 17, fontWeight: '600' },
  destructiveLabel: { color: colors.destructive },
  disabledLabel: { color: colors.secondaryLabel },
});
