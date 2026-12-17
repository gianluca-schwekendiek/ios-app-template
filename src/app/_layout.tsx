import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import { useEffect } from 'react';
import { useColorScheme } from 'react-native';

import { AppTabs } from '@/components/app-tabs';
import { useSettingsStore } from '@/stores/settings-store';
import { applyAppearance } from '@/utils/appearance';

// Fängt Renderfehler ab und zeigt einen Neu-laden-Bildschirm statt eines Absturzes.
export { ErrorBoundary } from 'expo-router';

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const appearance = useSettingsStore((state) => state.appearance);

  useEffect(() => applyAppearance(appearance), [appearance]);

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <AppTabs />
    </ThemeProvider>
  );
}
