import { create } from 'zustand';
import type { Property } from '@/types/property';
import { MAX_COMPARE_COUNT } from '@/lib/constants';

interface CompareStore {
  items: Property[];
  addItem: (p: Property) => boolean;
  removeItem: (id: string) => void;
  clearAll: () => void;
  isAdded: (id: string) => boolean;
}

export const useCompareStore = create<CompareStore>()((set, get) => ({
  items: [],
  addItem: (p) => {
    if (get().items.length >= MAX_COMPARE_COUNT) return false;
    if (get().isAdded(p.id)) return false;
    set((state) => ({ items: [...state.items, p] }));
    return true;
  },
  removeItem: (id) =>
    set((state) => ({ items: state.items.filter((item) => item.id !== id) })),
  clearAll: () => set({ items: [] }),
  isAdded: (id) => get().items.some((item) => item.id === id),
}));
