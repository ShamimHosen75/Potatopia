# QA report

Run on the cloud build machine (Linux, Node 22, Chromium from Playwright 1.63, SwiftShader for WebGL).

| Check | Command | Result |
|---|---|---|
| Type check (strict) | `npm run typecheck` | Pass |
| Lint | `npm run lint` | Pass, 0 warnings |
| Unit tests (Vitest) | `npm test` | 18/18 pass: pricing engine, quantities, bundle validity/pricing, basket merge/remove/sanitising, bundle store, WhatsApp message + URL encoding, hero geometry |
| E2E (Playwright, desktop 1440×900 + Pixel 7) | `npm run test:e2e` | 10/10 pass. Runs with `?nowebgl` to prove commerce works without WebGL: hero arrows/keys/dots + theme variable, 3-pack build → basket → reload persistence → checkout validation → message, quick view size/qty pricing, search, no horizontal overflow |
| Production build | `npm run build` | Pass. Main JS 424 kB (141 kB gzip); three/R3F/drei (882 kB, 242 kB gzip) load only with the 3D scenes |
| Manual browser pass | Playwright screenshots at 1440×900, 1128×640, 390×844 | Hero, story, grid, builder, rail, pouring, FAQ, newsletter, footer, drawer, checkout reviewed; issues found were fixed (see VISUAL_COMPARISON.md) |

## Local performance sample (not a field measurement)
`vite preview` on localhost, no throttling: LCP 268 ms desktop / 640 ms mobile viewport, CLS 0.017 / 0.044, ~1.6 MB transferred on first load. Re-measure on the real deployment with Lighthouse/CrUX before claiming CWV targets.

## Not tested
Real GPUs and real phones (Safari iOS in particular), screen-reader walkthrough, cross-browser (Firefox/Safari), slow-network behaviour, the live reference site.

## Known limitations
- Live reference site not inspected (network blocked); all fidelity work is from the recording.
- Procedural bag mesh (no gusset/sculpted wrinkles).
- Demo data everywhere: prices, sizes, delivery, WhatsApp number (empty), nutrition/ingredients/allergens (empty), social links.
- ৳ glyph falls back to a system font inside Anton headings.
