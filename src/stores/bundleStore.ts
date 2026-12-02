import { create } from 'zustand';
import { STORE } from '../config/store.ts';
import { getVariantBySize } from '../data/products.ts';
import type { BundleSlot } from '../types/index.ts';

export type Slots = [BundleSlot | null, BundleSlot | null, BundleSlot | null];

interface BundleState {
  slots: Slots;
  /** Packet size used for every slot (variant label, e.g. "50g"). */
  size: string;
  setSize: (size: string) => void;
  /** Add a product to the first empty slot. Returns the slot index used, or -1 if full/blocked. */
  add: (productId: string) => number;
  /** Replace the product in a specific slot. */
  replace: (index: number, productId: string) => void;
  remove: (index: number) => void;
  reset: () => void;
}

const slotFor = (productId: string, size: string): BundleSlot | null => {
  const v = getVariantBySize(productId, size);
  return v ? { productId, variantId: v.id } : null;
};

export const useBundleStore = create<BundleState>((set, get) => ({
  slots: [null, null, null],
  size: STORE.bundleDefaultSize,
  setSize: (size) =>
    set((st) => ({
      size,
      slots: st.slots.map((sl) => (sl ? slotFor(sl.productId, size) : null)) as Slots,
    })),
  add: (productId) => {
    const { slots } = get();
    const idx = slots.findIndex((s) => s === null);
    if (idx === -1) return -1;
    if (!STORE.bundleAllowDuplicates && slots.some((s) => s?.productId === productId)) return -1;
    const slot = slotFor(productId, get().size);
    if (!slot) return -1;
    const next = [...slots] as Slots;
    next[idx] = slot;
    set({ slots: next });
    return idx;
  },
  replace: (index, productId) => {
    const slot = slotFor(productId, get().size);
    if (!slot || index < 0 || index > 2) return;
    const next = [...get().slots] as Slots;
    next[index] = slot;
    set({ slots: next });
  },
  remove: (index) => {
    const next = [...get().slots] as Slots;
    next[index] = null;
    set({ slots: next });
  },
  reset: () => set({ slots: [null, null, null] }),
}));

export const filledCount = (slots: Slots) => slots.filter(Boolean).length;
