import { create } from 'zustand';
import type { UserState, AuthSession } from '@/services/types';
import { services } from '@/services/container';

interface UserStore {
  session: AuthSession | null;
  user: UserState | null;
  isLoading: boolean;
  setSession: (session: AuthSession | null) => void;
  loadUser: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

export const useUserStore = create<UserStore>(set => ({
  session: null,
  user: null,
  isLoading: true,

  setSession: session => set({ session }),

  loadUser: async () => {
    set({ isLoading: true });
    try {
      const [session, user] = await Promise.all([
        services.auth.getSession(),
        services.progress.getUserState(),
      ]);
      set({ session, user, isLoading: false });
    } catch {
      set({ isLoading: false });
    }
  },

  refreshUser: async () => {
    const user = await services.progress.getUserState();
    set({ user });
  },
}));
