import { create } from 'zustand';
import { FLAVORS } from '../data/flavors.ts';

interface FlavorState {
  /** Index of the active flavor in FLAVORS. */
  active: number;
  setActive: (i: number) => void;
  next: () => void;
  prev: () => void;
}

const wrap = (i: number) => ((i % FLAVORS.length) + FLAVORS.length) % FLAVORS.length;

export const useFlavorStore = create<FlavorState>((set) => ({
  active: 0,
  setActive: (i) => set({ active: wrap(i) }),
  next: () => set((s) => ({ active: wrap(s.active + 1) })),
  prev: () => set((s) => ({ active: wrap(s.active - 1) })),
}));

export const useActiveFlavor = () => useFlavorStore((s) => FLAVORS[s.active]);
