# Project architecture

```
src/
  App.tsx                 section order (matches the reference sequence)
  sections/               Hero, ProductStory, FlavorCollection, ThreePackBuilder, PickYourCrunch, ChipsPouring, FAQ, Newsletter
  scenes/                 lazily loaded R3F canvases: ProductStoryScene, PouringScene, ProductViewerScene
  components/three/       ChipBagModel, geometry (bag face, chip, bowl), FloatingChips, LightingRig, SceneErrorBoundary
  components/{layout,basket,products,checkout,ui}
  animations/heroCarousel.ts   pure hero geometry
  data/                   flavors (theme registry), products (variants, demo prices), faqs, ingredients
  config/                 brand, store (WhatsApp, discounts, newsletter), shipping, themes
  stores/                 flavorStore, bundleStore, basketStore (persisted + validated), uiStore
  utils/                  pricing, money, whatsapp, basketLines (zod validation)
  services/               analytics (dataLayer bridge), orders (future backend interface)
scripts/                  prepare-brand.py, render-packaging.mjs (+ packaging/*.mjs)
tests/unit, tests/e2e
```

## Key decisions
- **Hero is DOM + GSAP, not WebGL.** The reference hero is 2D renders on an arc; DOM keeps it crisp, instant and accessible, and it works without WebGL. One engine serves all nine flavors.
- **3D where the reference shows depth:** the story packet rotation, the 360° viewer and the pouring scene use React Three Fiber with one shared procedural bag geometry and per-flavor textures.
- **Three.js is code-split.** `three`, R3F and drei only load with the lazily imported scenes; the shop works with `?nowebgl` or when WebGL is missing (static fallbacks, error boundary).
- **Scroll scenes are pure functions of progress** (sticky containers + ScrollTrigger progress), so reverse scrolling is exact and nothing can fall through the bowl.
- **Canvases pause** (`frameloop="never"`) when their section is off-screen.
- **Money is integer minor units** everywhere; one pricing module feeds cards, builder, basket, checkout and the WhatsApp text.
