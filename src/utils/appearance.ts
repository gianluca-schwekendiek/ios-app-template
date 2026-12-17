import { Appearance } from 'react-native';

export type AppearanceMode = 'system' | 'light' | 'dark';

export function applyAppearance(mode: AppearanceMode) {
  Appearance.setColorScheme(mode === 'system' ? 'auto' : mode);
}
