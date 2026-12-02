import type { BasketLine, CustomerDetails } from '../types/index.ts';

/**
 * Future backend integration point. The frontend-only build does NOT submit
 * orders to a server; it prepares a WhatsApp message instead. Implement this
 * interface when an order API exists.
 */
export interface OrderService {
  submitOrder(input: { lines: BasketLine[]; customer: CustomerDetails }): Promise<{ reference: string }>;
}

export const orderService: OrderService | null = null;
