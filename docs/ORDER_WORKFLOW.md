# Order workflow (Cash on Delivery via WhatsApp)

No backend exists, so nothing is submitted or charged.

1. Customer adds products (any size/qty) and/or 3-packs. Basket persists in `localStorage` (`potatopia-basket-v1`), validated with zod on load (unknown products/variants dropped, quantities clamped 1–99, duplicates merged).
2. Basket → **Checkout · Cash on Delivery** (or **Order on WhatsApp**, same form).
3. Form (react-hook-form + zod): name, phone (10–15 digits), district/city, area, full address, notes. Customer details stay in memory only, never in localStorage.
4. **Prepare WhatsApp order** builds the message from state (`utils/whatsapp.ts`), following the brief's template: customer info, each product (flavor, size, qty, total), each 3-pack (packets, qty, total), subtotal, delivery "To Be Confirmed", estimated total "+ delivery", payment method, notes.
5. Screen says: "Your order details are ready. Send your WhatsApp message to request order confirmation." No fake success, no order number.
6. If `VITE_WHATSAPP_NUMBER` is set: **Open WhatsApp to send** → `https://wa.me/<number>?text=<encodeURIComponent(message)>`. Always available: **Copy order details**.
7. Seller confirms availability, delivery charge and total.

Single-product WhatsApp ordering is also available in quick view. Analytics events: `begin_checkout`, `cod_request_prepared`, `whatsapp_order_click` (never `purchase`).

Future backend: implement `services/orders.ts` (`OrderService.submitOrder`).
