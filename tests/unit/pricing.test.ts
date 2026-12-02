import { describe, expect, it } from 'vitest';
import {
  bundleLineTotal,
  bundleSlotsSum,
  bundleUnitPrice,
  clampQuantity,
  isValidBundle,
  itemCount,
  orderTotals,
  productLineTotal,
  subtotal,
} from '../../src/utils/pricing.ts';
import { formatMoney } from '../../src/utils/money.ts';
import type { BasketLine, BundleSlot } from '../../src/types/index.ts';

const slot = (id: string, size = '50g'): BundleSlot => ({ productId: id, variantId: `${id}-${size}` });

describe('pricing engine (minor units)', () => {
  it('formats BDT', () => {
    expect(formatMoney(9500)).toBe('৳95');
    expect(formatMoney(22000)).toBe('৳220');
    expect(formatMoney(1050)).toBe('৳10.50');
  });

  it('product line total = variant price × quantity', () => {
    expect(productLineTotal('golden-classic', 'golden-classic-100g', 3)).toBe(28500);
  });

  it('clamps invalid quantities', () => {
    expect(clampQuantity(-4)).toBe(1);
    expect(clampQuantity(0)).toBe(1);
    expect(clampQuantity(2.7)).toBe(2);
    expect(clampQuantity(Number.NaN)).toBe(1);
    expect(clampQuantity(1000)).toBe(99);
  });

  it('throws for unknown variants', () => {
    expect(() => productLineTotal('golden-classic', 'nope', 1)).toThrow();
  });

  it('bundle unit price = sum of packets − discount', () => {
    const slots = [slot('golden-classic'), slot('inferno-crunch'), slot('ocean-tang', '100g')];
    expect(bundleSlotsSum(slots)).toBe(5000 + 5000 + 9500);
    expect(bundleUnitPrice(slots)).toBe(19500);
    expect(bundleUnitPrice(slots, 1500)).toBe(18000);
    expect(bundleLineTotal(slots, 2)).toBe(39000);
  });

  it('rejects invalid bundles', () => {
    expect(isValidBundle([slot('golden-classic'), slot('ocean-tang')])).toBe(false);
    expect(isValidBundle([slot('golden-classic'), null, slot('ocean-tang')])).toBe(false);
    expect(isValidBundle([slot('golden-classic'), slot('x'), slot('ocean-tang')])).toBe(false);
    expect(() => bundleUnitPrice([slot('golden-classic')])).toThrow();
  });

  it('sums subtotal, delivery and discount', () => {
    const lines: BasketLine[] = [
      { kind: 'product', key: 'a', productId: 'golden-classic', variantId: 'golden-classic-25g', quantity: 2 },
      {
        kind: 'bundle',
        key: 'b',
        slots: [slot('golden-classic'), slot('golden-classic'), slot('cheddar-melt')],
        quantity: 1,
      },
    ];
    expect(subtotal(lines)).toBe(5000 + 15000);
    expect(orderTotals(lines, null)).toEqual({ subtotal: 20000, delivery: null, discount: 0, total: 20000 });
    expect(orderTotals(lines, 6000, 1000).total).toBe(25000);
    expect(itemCount(lines)).toBe(5);
  });
});
