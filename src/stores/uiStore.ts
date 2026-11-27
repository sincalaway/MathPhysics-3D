import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type Theme = 'light' | 'dark';

type UIState = {
  theme: Theme;
  toggleTheme: () => void;
};

export const useUIStore = create<UIState>()(persist(
  (set) => ({
    theme: 'dark',
    toggleTheme: () => set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),
  }),
  {
    name: 'mathphysics3d-ui-v1',
    version: 1,
    storage: createJSONStorage(() => localStorage),
    partialize: (state) => ({ theme: state.theme }),
  },
));
