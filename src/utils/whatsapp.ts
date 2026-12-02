import { FLAVOR_BY_ID } from '../data/flavors.ts';
import { getProduct, getVariant } from '../data/products.ts';
import { STORE } from '../config/store.ts';
import type { BasketLine, CustomerDetails } from '../types/index.ts';
import { formatMoney } from './money.ts';
import { lineTotal, orderTotals } from './pricing.ts';

const slotLabel = (productId: string, variantId: string) => {
  const p = getProduct(productId);
  const v = getVariant(productId, variantId);
  return `${p?.name ?? productId} (${p ? FLAVOR_BY_ID[p.flavorId].flavorName : ''}, ${v?.size ?? ''})`;
};

/** Build the order message entirely from application state. */
export const buildOrderMessage = (
  lines: readonly BasketLine[],
  customer: CustomerDetails | null,
  delivery: number | null,
): string => {
  const t = orderTotals(lines, delivery);
  const out: string[] = ['Hello Potatopia!', '', 'I would like to place the following order:', ''];
  if (customer) {
    out.push(
      'CUSTOMER INFORMATION',
      `Name: ${customer.name}`,
      `Phone: ${customer.phone}`,
      `Delivery Address: ${customer.address}, ${customer.area}, ${customer.district}`,
      '',
    );
  }
  out.push('ORDER DETAILS');
  lines.forEach((l, i) => {
    out.push('');
    if (l.kind === 'product') {
      const p = getProduct(l.productId);
      const v = getVariant(l.productId, l.variantId);
      out.push(
        `${i + 1}. ${p?.name ?? l.productId}`,
        `Flavor: ${p ? FLAVOR_BY_ID[p.flavorId].flavorName : ''}`,
        `Packet Size: ${v?.size ?? ''}`,
        `Quantity: ${l.quantity}`,
        `Total: ${formatMoney(lineTotal(l))}`,
      );
    } else {
      out.push(`${i + 1}. Custom 3-Pack`);
      l.slots.forEach((s, j) => out.push(`Packet ${j + 1}: ${slotLabel(s.productId, s.variantId)}`));
      out.push(`Bundle Quantity: ${l.quantity}`, `Bundle Total: ${formatMoney(lineTotal(l))}`);
    }
  });
  out.push(
    '',
    'ORDER SUMMARY',
    `Subtotal: ${formatMoney(t.subtotal)}`,
    `Delivery Charge: ${t.delivery === null ? 'To Be Confirmed' : formatMoney(t.delivery)}`,
  );
  if (t.discount > 0) out.push(`Discount: -${formatMoney(t.discount)}`);
  out.push(
    `Estimated Total: ${formatMoney(t.total)}${t.delivery === null ? ' + delivery' : ''}`,
    '',
    'Payment Method: Cash on Delivery',
  );
  if (customer) out.push(`Additional Notes: ${customer.notes?.trim() || 'None'}`);
  out.push('', 'Please confirm my order and delivery availability.', '', 'Thank you!');
  return out.join('\n');
};

/** Returns a wa.me link, or null when no business number is configured. */
export const whatsappUrl = (message: string, number: string = STORE.whatsappNumber): string | null => {
  const n = number.replace(/\D/g, '');
  if (n.length < 8) return null;
  return `https://wa.me/${n}?text=${encodeURIComponent(message)}`;
};
