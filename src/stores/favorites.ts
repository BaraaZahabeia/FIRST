import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type FavoritesState = {
  ids: string[];
  toggle: (id: string) => void;
  isFavorite: (id: string) => boolean;
};

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (id) => {
        if (get().ids.includes(id)) {
          set({ ids: get().ids.filter((i) => i !== id) });
        } else {
          set({ ids: [...get().ids, id] });
        }
      },
      isFavorite: (id) => get().ids.includes(id),
    }),
    { name: 'first-cafe-v2-favorites' }
  )
);
