import { z } from 'zod';
import { getProduct, getVariant } from '../data/products.ts';
import type { BasketLine, BundleSlot } from '../types/index.ts';
import { clampQuantity } from './pricing.ts';

export const productKey = (productId: string, variantId: string) => `p:${productId}:${variantId}`;
/** Order-sensitive key: the same flavors in a different slot order are a different visual bundle. */
export const bundleKey = (slots: readonly BundleSlot[]) =>
  `b:${slots.map((s) => `${s.productId}@${s.variantId}`).join('|')}`;

const slotSchema = z.object({ productId: z.string(), variantId: z.string() });
const lineSchema = z.discriminatedUnion('kind', [
  z.object({
    kind: z.literal('product'),
    key: z.string(),
    productId: z.string(),
    variantId: z.string(),
    quantity: z.number(),
  }),
  z.object({
    kind: z.literal('bundle'),
    key: z.string(),
    slots: z.tuple([slotSchema, slotSchema, slotSchema]),
    quantity: z.number(),
  }),
]);

/** Validate basket data restored from LocalStorage; drops anything unknown or malformed. */
export const sanitizeLines = (raw: unknown): BasketLine[] => {
  if (!Array.isArray(raw)) return [];
  const out: BasketLine[] = [];
  for (const item of raw) {
    const parsed = lineSchema.safeParse(item);
    if (!parsed.success) continue;
    const l = parsed.data;
    if (l.kind === 'product') {
      if (!getProduct(l.productId) || !getVariant(l.productId, l.variantId)) continue;
      out.push({ ...l, key: productKey(l.productId, l.variantId), quantity: clampQuantity(l.quantity) });
    } else {
      if (!l.slots.every((s) => getVariant(s.productId, s.variantId))) continue;
      out.push({ ...l, key: bundleKey(l.slots), quantity: clampQuantity(l.quantity) });
    }
  }
  // merge duplicates by key
  const merged = new Map<string, BasketLine>();
  for (const l of out) {
    const prev = merged.get(l.key);
    merged.set(l.key, prev ? { ...prev, quantity: clampQuantity(prev.quantity + l.quantity) } : l);
  }
  return [...merged.values()];
};
