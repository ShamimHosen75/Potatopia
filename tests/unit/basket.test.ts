import { beforeEach, describe, expect, it } from 'vitest';
import { useBasketStore } from '../../src/stores/basketStore.ts';
import { useBundleStore, filledCount } from '../../src/stores/bundleStore.ts';
import { sanitizeLines } from '../../src/utils/basketLines.ts';

describe('basket store', () => {
  beforeEach(() => useBasketStore.setState({ lines: [] }));

  it('adds products and merges the same variant', () => {
    const s = useBasketStore.getState();
    s.addProduct('golden-classic', 'golden-classic-100g');
    s.addProduct('golden-classic', 'golden-classic-100g', 2);
    s.addProduct('golden-classic', 'golden-classic-50g');
    const lines = useBasketStore.getState().lines;
    expect(lines).toHaveLength(2);
    expect(lines[0].quantity).toBe(3);
  });

  it('keeps differently configured bundles separate and merges identical ones', () => {
    const s = useBasketStore.getState();
    const a = [
      { productId: 'golden-classic', variantId: 'golden-classic-50g' },
      { productId: 'ocean-tang', variantId: 'ocean-tang-50g' },
      { productId: 'inferno-crunch', variantId: 'inferno-crunch-50g' },
    ];
    expect(s.addBundle(a)).toBe(true);
    expect(s.addBundle(a)).toBe(true);
    expect(s.addBundle([a[2], a[1], a[0]])).toBe(true);
    expect(s.addBundle(a.slice(0, 2))).toBe(false);
    const lines = useBasketStore.getState().lines;
    expect(lines).toHaveLength(2);
    expect(lines[0].quantity).toBe(2);
  });

  it('updates quantity (never below 1) and removes lines', () => {
    const s = useBasketStore.getState();
    s.addProduct('cheddar-melt', 'cheddar-melt-25g');
    const key = useBasketStore.getState().lines[0].key;
    s.setQuantity(key, -5);
    expect(useBasketStore.getState().lines[0].quantity).toBe(1);
    s.removeLine(key);
    expect(useBasketStore.getState().lines).toHaveLength(0);
  });

  it('sanitizes restored LocalStorage data', () => {
    const restored = sanitizeLines([
      { kind: 'product', key: 'x', productId: 'golden-classic', variantId: 'golden-classic-100g', quantity: 2 },
      { kind: 'product', key: 'y', productId: 'ghost', variantId: 'ghost-1', quantity: 1 },
      { kind: 'product', key: 'z', productId: 'golden-classic', variantId: 'golden-classic-100g', quantity: -3 },
      {
        kind: 'bundle',
        key: 'b',
        slots: [{ productId: 'golden-classic', variantId: 'golden-classic-50g' }],
        quantity: 1,
      },
      'garbage',
      null,
    ]);
    expect(restored).toHaveLength(1);
    expect(restored[0].quantity).toBe(3);
    expect(sanitizeLines('nope')).toEqual([]);
  });
});

describe('bundle builder store', () => {
  beforeEach(() => useBundleStore.getState().reset());

  it('fills slots in order, allows duplicates, and caps at three', () => {
    const s = useBundleStore.getState();
    expect(s.add('golden-classic')).toBe(0);
    expect(s.add('golden-classic')).toBe(1);
    expect(s.add('ocean-tang')).toBe(2);
    expect(s.add('inferno-crunch')).toBe(-1);
    expect(filledCount(useBundleStore.getState().slots)).toBe(3);
  });

  it('removes, replaces and changes size', () => {
    const s = useBundleStore.getState();
    s.add('golden-classic');
    s.add('ocean-tang');
    s.remove(0);
    expect(useBundleStore.getState().slots[0]).toBeNull();
    expect(s.add('cheddar-melt')).toBe(0);
    s.replace(1, 'inferno-crunch');
    expect(useBundleStore.getState().slots[1]?.productId).toBe('inferno-crunch');
    s.setSize('100g');
    expect(useBundleStore.getState().slots[1]?.variantId).toBe('inferno-crunch-100g');
  });
});
