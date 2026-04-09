import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User } from '@/types';

interface UserState {
  users: User[];
  setUsers: (users: User[]) => void;
  apiIsLoading: boolean;
  setApiIsLoading: (loading: boolean) => void;
  apiError: string | null;
  setApiError: (error: string | null) => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      users: [],
      setUsers: (users) => set({ users }),
      apiIsLoading: false,
      setApiIsLoading: (loading) => set({ apiIsLoading: loading }),
      apiError: null,
      setApiError: (error) => set({ apiError: error }),
    }),
    {
      name: 'user-storage',
      partialize: (state) => ({ users: state.users }),
    }
  )
);
