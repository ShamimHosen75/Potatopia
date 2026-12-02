/**
 * Analytics event bridge. No vendor is configured by default; events are pushed
 * to window.dataLayer when it exists (GTM / GA4) and are otherwise ignored.
 * Note: preparing a WhatsApp message is NOT a purchase, so no "purchase" event exists.
 */
export type AnalyticsEvent =
  | 'view_item'
  | 'select_flavor'
  | 'hero_interaction'
  | 'product_rotate'
  | 'bundle_create'
  | 'add_to_cart'
  | 'remove_from_cart'
  | 'begin_checkout'
  | 'whatsapp_order_click'
  | 'cod_request_prepared';

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

export const track = (event: AnalyticsEvent, params: Record<string, unknown> = {}) => {
  if (typeof window === 'undefined' || !Array.isArray(window.dataLayer)) return;
  window.dataLayer.push({ event, ...params });
};
