# CLAUDE.md — working on Potatopia

Read `MASTER_PROMPT.md` (the brief) and `docs/IMPLEMENTATION_PLAN.md` (status) first.

## Rules from the owner
- Never ship Lay's logos, packaging, text or code. The reference site/video are for layout and motion only. Use the supplied Potatopia logo unchanged.
- Never invent business facts: no real WhatsApp number, prices, delivery coverage, certifications, nutrition, ingredients, allergens, reviews or discounts. Keep demo data clearly labelled.
- No fake order success, order numbers, or newsletter confirmations. No backend, auth, payments unless asked.
- Commerce must work without WebGL (`?nowebgl`).
- Do not deploy publicly without approval. Work on a branch and open a PR.

## Commands
`npm run dev` · `npm run typecheck` · `npm run lint` · `npm test` · `npm run test:e2e` · `npm run build` · `npm run assets:packaging`

## Conventions
- Money is integer minor units; use `utils/pricing.ts` and `utils/money.ts` only.
- One hero engine for all flavors; theme via `--flavor-*` CSS variables (`config/themes.ts`).
- 3D scenes live in `src/scenes/` and must stay lazily imported; wrap them in `SceneErrorBoundary` with an image fallback.
- Scroll scenes compute state as a pure function of progress (reverse-scroll safe).
- `src/data/flavors.ts` is imported by the Node packaging script: keep it free of non-erasable TS syntax and import with `.ts` extensions.
