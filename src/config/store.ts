import type { CurrencyCode } from '../types/index.ts';

/**
 * Store configuration. All values are editable.
 *
 * WhatsApp: put the business number in international format WITHOUT "+" or
 * spaces (e.g. 8801XXXXXXXXX) in VITE_WHATSAPP_NUMBER or directly below.
 * It is intentionally empty: the project must not invent a real number.
 */
export const STORE = {
  currency: 'BDT' as CurrencyCode,
  currencySymbol: '৳',
  locale: 'en-BD',
  whatsappNumber: (import.meta.env?.VITE_WHATSAPP_NUMBER as string | undefined)?.replace(/\D/g, '') ?? '',
  /** Bundle discount in minor units. 0 = no discount (none approved yet). */
  bundleDiscount: 0,
  /** Order-level discount in minor units. 0 = none approved. */
  orderDiscount: 0,
  /** Allow the same flavor more than once in a 3-pack. */
  bundleAllowDuplicates: true,
  /** Size used for packets in the 3-pack builder (variant label). */
  bundleDefaultSize: '50g',
  /** Newsletter endpoint. Empty = submission disabled (no fake confirmations). */
  newsletterEndpoint: (import.meta.env?.VITE_NEWSLETTER_ENDPOINT as string | undefined) ?? '',
  maxQuantity: 99,
} as const;

export const isWhatsappConfigured = () => STORE.whatsappNumber.length >= 8;
