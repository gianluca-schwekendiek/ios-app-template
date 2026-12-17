import 'expo-sqlite/localStorage/install';

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { AppearanceMode } from '@/utils/appearance';

type SettingsState = {
  appearance: AppearanceMode;
  hideCompleted: boolean;
  setAppearance: (appearance: AppearanceMode) => void;
  setHideCompleted: (hideCompleted: boolean) => void;
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      appearance: 'system',
      hideCompleted: false,
      setAppearance: (appearance) => set({ appearance }),
      setHideCompleted: (hideCompleted) => set({ hideCompleted }),
    }),
    { name: 'settings', version: 1, storage: createJSONStorage(() => localStorage) }
  )
);
