import type { AppearanceMode } from './appearance';

export type { AppearanceMode } from './appearance';

export function applyAppearance(mode: AppearanceMode) {
  document.documentElement.style.colorScheme = mode === 'system' ? 'light dark' : mode;
}
