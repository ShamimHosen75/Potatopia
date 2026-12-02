# Hero carousel spec

Engine: `src/animations/heroCarousel.ts` (pure geometry, unit tested) + `src/sections/Hero.tsx` (state, GSAP, input).

## Geometry (desktop ≥ 768 px)

`bagWidth = min(0.155 × vw, 0.25 × vh)`; all values below scale with `bagWidth / 175` (175 px = active packet width measured in the 1128 px reference frame).

| Offset from active (d) | x (ref px) | y drop (ref px) | scale | tilt (°, outward) | rotateY (°) | z-index |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 1.00 | 0 | 0 | 20 |
| ±1 | ±156 | 14 | 0.86 | ±5 | ∓7 | 18 |
| ±2 | ±272 | 26 | 0.72 | ±9 | ∓14 | 16 |
| ±3 | ±372 | 38 | 0.60 | ±13 | ∓21 | 14 |
| ±4 | ±456 | 48 | 0.50 | ±17 | ∓21 | 12 |

Brightness falls 3.5 % per step. Offsets are the shortest circular distance in a ring of 9, so every packet is always visible on desktop.

Mobile (< 768 px): `bagWidth = min(0.5 × vw, 0.3 × vh)`, ±2 visible, steps 0.86 / 1.5 × bagWidth.

## Transition

1. Store updates `active` (Zustand `flavorStore`).
2. Theme engine writes `--flavor-*` CSS variables (`config/themes.ts`) → hero, rings, header, story section all cross-fade.
3. Each packet tweens to its new slot (0.95 s `power3.inOut`). A packet that wraps around the ring (|Δd| > 4.5) fades in from beyond the outer edge instead of crossing the stage.
4. Title: blur-out up, swap text, blur-in from below. Rings pulse.
5. Index numeral, dots, eyebrow and CTA update.

## Input

Click a side packet → it becomes active. Click the active packet or ↗ → quick view. Arrows, dots, ← / → keys on the focused stage, horizontal swipe (> 40 px, only when more horizontal than vertical, so vertical page scroll still works). Autoplay every 4.8 s; stops on any manual interaction, pauses on hover/focus, when the hero is off-screen or the tab is hidden, and is disabled for reduced-motion users.
