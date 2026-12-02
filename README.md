# Potatopia — The World of Crunch

Immersive 3D potato-chips shop: a curved flavor carousel hero, scroll-driven 3D packet story, nine flavor themes, build-your-own 3-pack, hanging product rail, a chips-pouring scene with a glass bowl, and a frontend-only Cash on Delivery / WhatsApp checkout.

Live: https://potatopia-store.vercel.app

> All product names, prices, sizes and packaging are **editable demonstration content**. Packaging is original, generated artwork; back-of-pack data is clearly marked illustrative.

## Quick start
```
npm install
npm run dev            # http://localhost:5173
npm test               # unit tests (Vitest)
npm run test:e2e       # Playwright (builds + previews automatically)
npm run build          # production build → dist/
```
Append `?nowebgl` to the URL to try the no-WebGL fallback.

## Stack
React 18 · TypeScript (strict) · Vite 5 · Tailwind 3 · Three.js + React Three Fiber + drei · GSAP + ScrollTrigger · Zustand · Zod + React Hook Form · Vitest · Playwright.

## Configure
- Flavors/themes: `src/data/flavors.ts` · products/prices: `src/data/products.ts`
- WhatsApp number, discounts, newsletter: `.env` / `src/config/store.ts`
- Regenerate artwork: `npm run assets:brand`, `npm run assets:packaging`

## Docs
`docs/` holds the reference analysis, animation timeline, hero spec, design system, architecture, implementation plan, product/packaging/bundle guides, 3D integration, asset licences, order workflow, visual comparison, QA report and deployment guide. The original brief is in `MASTER_PROMPT.md`.
