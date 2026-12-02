# Product configuration

All product content is local TypeScript and safe to edit.

- **Flavors / themes:** `src/data/flavors.ts`. Change names, taglines, colours (`theme`, `packaging`), ingredient motifs. Adding a flavor: add a `FlavorId`, an entry here, run `npm run assets:packaging`, done; hero, grid, builder, rail and search pick it up automatically.
- **Sizes and prices:** `DEMO_SIZES` in `src/data/products.ts`, in minor units (৳95 = `9500`). Set `available: false` to grey a size out. Per-product variants can replace the shared list.
- **Verified info:** `verified.ingredients / nutrition / allergens` per product. Left empty on purpose; the UI shows "Awaiting verified information" until filled.
- **Store settings:** `src/config/store.ts`: `VITE_WHATSAPP_NUMBER` (digits, international format), `bundleDiscount`, `orderDiscount` (both 0 = none approved), `bundleAllowDuplicates`, `bundleDefaultSize`, `VITE_NEWSLETTER_ENDPOINT`.
- **Delivery:** `src/config/shipping.ts`. Currently one zone with `charge: null` ("To be confirmed").
- **FAQ:** `src/data/faqs.ts`.
- **Brand links/contact:** `src/config/brand.ts` (social links and email are empty placeholders).

Demonstration prices (editable, not approved): 25g ৳25 · 50g ৳50 · 100g ৳95 · 150g ৳140 · 250g ৳220.
