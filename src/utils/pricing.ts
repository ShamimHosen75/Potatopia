import { getProduct, getVariant } from '../data/products.ts';
import { STORE } from '../config/store.ts';
import type { BasketLine, BundleSlot } from '../types/index.ts';

/** Clamp a quantity into the valid integer range [1, max]. */
export const clampQuantity = (q: number, max: number = STORE.maxQuantity): number => {
  if (!Number.isFinite(q)) return 1;
  return Math.min(max, Math.max(1, Math.floor(q)));
};

/** Product Line Total = Variant Price × Quantity. */
export const productLineTotal = (productId: string, variantId: string, quantity: number): number => {
  const v = getVariant(productId, variantId);
  if (!v) throw new Error(`Unknown variant ${productId}/${variantId}`);
  return v.price * clampQuantity(quantity);
};

export const isValidBundle = (
  slots: readonly (BundleSlot | null | undefined)[],
): slots is [BundleSlot, BundleSlot, BundleSlot] =>
  slots.length === 3 && slots.every((s) => !!s && !!getProduct(s.productId) && !!getVariant(s.productId, s.variantId));

/** Sum of the selected packet prices (any number of filled slots). */
export const bundleSlotsSum = (slots: readonly (BundleSlot | null | undefined)[]): number =>
  slots.reduce((sum, s) => (s ? sum + (getVariant(s.productId, s.variantId)?.price ?? 0) : sum), 0);

/** Bundle Unit Price = Sum of Selected Packet Prices − Approved Bundle Discount. */
export const bundleUnitPrice = (slots: readonly BundleSlot[], discount: number = STORE.bundleDiscount): number => {
  if (!isValidBundle(slots)) throw new Error('Invalid bundle configuration');
  return Math.max(0, bundleSlotsSum(slots) - discount);
};

export const bundleLineTotal = (slots: readonly BundleSlot[], quantity: number, discount?: number): number =>
  bundleUnitPrice(slots, discount) * clampQuantity(quantity);

export const lineTotal = (line: BasketLine): number =>
  line.kind === 'product'
    ? productLineTotal(line.productId, line.variantId, line.quantity)
    : bundleLineTotal(line.slots, line.quantity);

export const lineUnitPrice = (line: BasketLine): number =>
  line.kind === 'product' ? (getVariant(line.productId, line.variantId)?.price ?? 0) : bundleUnitPrice(line.slots);

export const subtotal = (lines: readonly BasketLine[]): number => lines.reduce((s, l) => s + lineTotal(l), 0);

export interface OrderTotals {
  subtotal: number;
  /** null when the delivery charge is still to be confirmed. */
  delivery: number | null;
  discount: number;
  /** Estimated total; excludes delivery when it is not yet known. */
  total: number;
}

/** Estimated Total = Subtotal + Delivery − Approved Order Discount. */
export const orderTotals = (
  lines: readonly BasketLine[],
  delivery: number | null,
  discount: number = STORE.orderDiscount,
): OrderTotals => {
  const sub = subtotal(lines);
  return { subtotal: sub, delivery, discount, total: Math.max(0, sub + (delivery ?? 0) - discount) };
};

export const itemCount = (lines: readonly BasketLine[]): number =>
  lines.reduce((n, l) => n + l.quantity * (l.kind === 'bundle' ? 3 : 1), 0);
