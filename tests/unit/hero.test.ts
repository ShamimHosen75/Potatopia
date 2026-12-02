import { describe, expect, it } from 'vitest';
import { computeLayout, ringOffset, slotTransform } from '../../src/animations/heroCarousel.ts';

describe('hero carousel geometry', () => {
  it('computes shortest ring offsets', () => {
    expect(ringOffset(0, 0, 9)).toBe(0);
    expect(ringOffset(8, 0, 9)).toBe(-1);
    expect(ringOffset(4, 0, 9)).toBe(4);
    expect(ringOffset(5, 0, 9)).toBe(-4);
  });

  it('is symmetric and shrinks away from the centre', () => {
    const L = computeLayout(1440, 900);
    const c = slotTransform(0, L);
    const r = slotTransform(2, L);
    const l = slotTransform(-2, L);
    expect(c.scale).toBe(1);
    expect(r.scale).toBeLessThan(1);
    expect(r.x).toBeCloseTo(-l.x);
    expect(r.rotate).toBeCloseTo(-l.rotate);
    expect(c.zIndex).toBeGreaterThan(r.zIndex);
  });

  it('shows ±2 packets on mobile', () => {
    const L = computeLayout(390, 844);
    expect(slotTransform(2, L).opacity).toBe(1);
    expect(slotTransform(3, L).opacity).toBe(0);
  });
});
