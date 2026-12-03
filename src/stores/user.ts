import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type User = {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  points: number;
};

type UserState = {
  user: User | null;
  setUser: (user: User | null) => void;
  addPoints: (points: number) => void;
};

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      user: null,
      setUser: (user) => set({ user }),
      addPoints: (points) =>
        set((state) => ({
          user: state.user ? { ...state.user, points: state.user.points + points } : null,
        })),
    }),
    { name: 'first-cafe-user' }
  )
);
