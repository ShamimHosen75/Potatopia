# Implementation plan and status

| Phase | Status | Notes |
|---|---|---|
| 01 Reference analysis | Done (video only) | Live site unreachable from the sandbox; see REFERENCE_ANALYSIS.md |
| 02 Foundation | Done | Vite + React 18 + TS strict + Tailwind 3, tokens, data, stores |
| 03 Hero carousel | Done | Curved 9-packet ring, theme engine, all inputs, autoplay |
| 04 3D presentation | Done | Procedural bag mesh, story scroll scene, 360° viewer, floating chips/ingredients |
| 05 Product collection | Done | 5-col grid, filters, quick view with sizes/qty |
| 06 3-pack builder | Done | Slots, FLIP animation, duplicates, replace, remove, reset, size, basket |
| 07 Cinematic sections | Done | Hanging rail, pouring scene with glass bowl + replay, FAQ, newsletter, footer |
| 08 Commerce | Done | Basket drawer + pill, persistence, COD checkout, WhatsApp message, copy fallback |
| 09 Optimisation | Partly | Code-splitting, paused canvases, mobile particle counts, reduced motion, no-WebGL fallback. Not done: KTX2/AVIF, Lighthouse/CWV measurement |
| 10 Testing & delivery | Done for scope | 18 unit + 10 e2e tests, lint, build. No public deploy (needs approval) |

## Remaining / next
1. Verify against the live reference site once reachable and tune numbers in HERO_CAROUSEL_SPEC.
2. Replace demo data: real products, prices, sizes, WhatsApp number, delivery charges, verified ingredients/nutrition/allergens.
3. Optional sculpted GLB bag (crinkles, gusset) to replace the procedural mesh (see 3D_MODEL_INTEGRATION.md).
4. Measure Core Web Vitals on a real deployment; add AVIF variants and KTX2 textures if needed.
5. Real social links, privacy policy and terms pages.
