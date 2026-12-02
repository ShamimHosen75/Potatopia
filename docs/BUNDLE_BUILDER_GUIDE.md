# Build-your-3-pack guide

State: `src/stores/bundleStore.ts` → `slots: [Slot|null, Slot|null, Slot|null]`, `size`.

- `add(productId)` fills the first empty slot, returns its index or `-1` when full (or when duplicates are disabled and the flavor is already in).
- `replace(index, productId)`: tap a filled packet to select it (gold dashed outline), then pick a flavor.
- `remove(index)`: × button, animated exit.
- `setSize(size)` re-maps every slot to the chosen size variant (25g / 50g / 100g shown).
- `reset()`.

Price shown = sum of selected packet prices (`bundleSlotsSum`); when complete, `bundleUnitPrice = sum − STORE.bundleDiscount` (0 today). Add to basket is disabled until 3/3. Basket lines are keyed by the ordered slot configuration, so identical bundles merge quantities and different ones stay separate.

Animation: FLIP from the clicked picker thumbnail to the slot (GSAP), each slot has a resting pose (−7°, 2°, 8°), completion pulse, staggered exit after adding.
