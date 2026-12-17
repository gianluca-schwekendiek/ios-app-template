import { Color } from 'expo-router';
import { Platform } from 'react-native';

/**
 * Semantische Farben. Auf iOS echte UIKit-Systemfarben, die Hell/Dunkel und
 * erhöhten Kontrast selbst berücksichtigen; im Web CSS-Variablen aus global.css.
 */
export const colors = {
  label: Platform.select({ ios: Color.ios.label, default: 'var(--label)' }),
  secondaryLabel: Platform.select({
    ios: Color.ios.secondaryLabel,
    default: 'var(--secondary-label)',
  }),
  separator: Platform.select({ ios: Color.ios.separator, default: 'var(--separator)' }),
  background: Platform.select({
    ios: Color.ios.systemGroupedBackground,
    default: 'var(--background)',
  }),
  card: Platform.select({
    ios: Color.ios.secondarySystemGroupedBackground,
    default: 'var(--card)',
  }),
  fill: Platform.select({ ios: Color.ios.tertiarySystemFill, default: 'var(--fill)' }),
  tint: Platform.select({ ios: Color.ios.systemBlue, default: 'var(--tint)' }),
  onTint: Platform.select({ ios: 'white', default: 'var(--on-tint)' }),
  destructive: Platform.select({ ios: Color.ios.systemRed, default: 'var(--destructive)' }),
};
