import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { BasketLine, BundleSlot } from '../types/index.ts';
import { bundleKey, productKey, sanitizeLines } from '../utils/basketLines.ts';
import { clampQuantity, isValidBundle } from '../utils/pricing.ts';
import { getVariant } from '../data/products.ts';
import { track } from '../services/analytics.ts';

interface BasketState {
  lines: BasketLine[];
  addProduct: (productId: string, variantId: string, quantity?: number) => void;
  addBundle: (slots: BundleSlot[], quantity?: number) => boolean;
  setQuantity: (key: string, quantity: number) => void;
  removeLine: (key: string) => void;
  clear: () => void;
}

export const BASKET_STORAGE_KEY = 'potatopia-basket-v1';

export const useBasketStore = create<BasketState>()(
  persist(
    (set, get) => ({
      lines: [],
      addProduct: (productId, variantId, quantity = 1) => {
        if (!getVariant(productId, variantId)) return;
        const key = productKey(productId, variantId);
        const lines = get().lines;
        const existing = lines.find((l) => l.key === key);
        set({
          lines: existing
            ? lines.map((l) => (l.key === key ? { ...l, quantity: clampQuantity(l.quantity + quantity) } : l))
            : [...lines, { kind: 'product', key, productId, variantId, quantity: clampQuantity(quantity) }],
        });
        track('add_to_cart', { item_id: productId, variant: variantId, quantity });
      },
      addBundle: (slots, quantity = 1) => {
        if (!isValidBundle(slots)) return false;
        const s = slots.map((x) => ({ ...x })) as [BundleSlot, BundleSlot, BundleSlot];
        const key = bundleKey(s);
        const lines = get().lines;
        const existing = lines.find((l) => l.key === key);
        set({
          lines: existing
            ? lines.map((l) => (l.key === key ? { ...l, quantity: clampQuantity(l.quantity + quantity) } : l))
            : [...lines, { kind: 'bundle', key, slots: s, quantity: clampQuantity(quantity) }],
        });
        track('add_to_cart', { item_id: 'bundle', slots: s.map((x) => x.productId) });
        return true;
      },
      setQuantity: (key, quantity) =>
        set({ lines: get().lines.map((l) => (l.key === key ? { ...l, quantity: clampQuantity(quantity) } : l)) }),
      removeLine: (key) => {
        set({ lines: get().lines.filter((l) => l.key !== key) });
        track('remove_from_cart', { key });
      },
      clear: () => set({ lines: [] }),
    }),
    {
      name: BASKET_STORAGE_KEY,
      version: 1,
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ lines: s.lines }),
      merge: (persisted, current) => ({
        ...current,
        lines: sanitizeLines((persisted as { lines?: unknown } | undefined)?.lines),
      }),
    },
  ),
);
