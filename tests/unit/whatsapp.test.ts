import { describe, expect, it } from 'vitest';
import { buildOrderMessage, whatsappUrl } from '../../src/utils/whatsapp.ts';
import type { BasketLine } from '../../src/types/index.ts';

const lines: BasketLine[] = [
  { kind: 'product', key: 'a', productId: 'ocean-tang', variantId: 'ocean-tang-150g', quantity: 2 },
  {
    kind: 'bundle',
    key: 'b',
    quantity: 1,
    slots: [
      { productId: 'golden-classic', variantId: 'golden-classic-50g' },
      { productId: 'golden-classic', variantId: 'golden-classic-50g' },
      { productId: 'ultimate-mix', variantId: 'ultimate-mix-50g' },
    ],
  },
];

describe('WhatsApp order message', () => {
  it('is generated from state with totals and customer details', () => {
    const msg = buildOrderMessage(
      lines,
      { name: 'Rahim', phone: '01700000000', district: 'Dhaka', area: 'Mirpur', address: 'House 5', notes: '' },
      null,
    );
    expect(msg).toContain('Name: Rahim');
    expect(msg).toContain('1. Ocean Tang');
    expect(msg).toContain('Packet Size: 150g');
    expect(msg).toContain('Total: ৳280');
    expect(msg).toContain('2. Custom 3-Pack');
    expect(msg).toContain('Packet 3: Ultimate Mix (All Dressed, 50g)');
    expect(msg).toContain('Bundle Total: ৳150');
    expect(msg).toContain('Subtotal: ৳430');
    expect(msg).toContain('Delivery Charge: To Be Confirmed');
    expect(msg).toContain('Payment Method: Cash on Delivery');
    expect(msg).toContain('Additional Notes: None');
  });

  it('returns null without a configured number and encodes the text otherwise', () => {
    expect(whatsappUrl('hi', '')).toBeNull();
    const url = whatsappUrl('Hello & thanks!', '+880 1700-000000');
    expect(url).toBe('https://wa.me/8801700000000?text=Hello%20%26%20thanks!');
  });
});
