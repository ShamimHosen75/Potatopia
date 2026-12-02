# Animation timeline (refined from the recording)

| Ref time | Potatopia section | Trigger | Duration / easing | Implementation |
|---|---|---|---|---|
| 0:00–0:05 | `Hero` | click / arrows / dots / keys / swipe / autoplay 4.8 s | packets 0.95 s `power3.inOut`; title out 0.32 s `power2.in`, in 0.6 s `power3.out` with blur; rings 1.1 s `elastic.out(1,0.6)`; background 0.9 s CSS | `sections/Hero.tsx`, `animations/heroCarousel.ts` |
| 0:06–0:17 | `ProductStory` (`#crunch`) | scroll, sticky 420 vh (360 vh mobile) | ScrollTrigger scrub 0.6; bag pose interpolated with smoothstep between 5 keyframes; chapter copy cross-fades 0.25 of a chapter | `sections/ProductStory.tsx`, `scenes/ProductStoryScene.tsx` |
| 0:15–0:17 | ingredient / chip burst | same scroll range, last 30 % | sprites spread outwards, instanced chips accelerate | `FloatingChips`, `Ingredients` in the story scene |
| 0:18–0:21 | `FlavorCollection` | enters viewport (once) | cards rise 80 px with ±3° rotation, stagger 0.06, 0.9 s | GSAP + ScrollTrigger |
| 0:21–0:33 | `ThreePackBuilder` | picker click | FLIP from thumbnail to slot, 0.85 s `back.out(1.4)`; remove 0.4 s `power2.in`; add-to-basket exit stagger 0.08 | GSAP |
| 0:33–0:39 | `PickYourCrunch` | drag / swipe / arrows / click | swing 4.5 s CSS loop; flip 0.8 s CSS 3D | CSS |
| 0:39–0:44 | `ChipsPouring` (`#story`) | scroll, sticky 300 vh; Replay button runs 0→1 over 5.5 s | stages: reveal 0–0.18, position/tilt 0.16–0.30, pour 0.30–0.76, fill (chips settle), serve 0.80–0.95 | `scenes/PouringScene.tsx` (pure function of progress, so reverse scrolling is exact) |
| 0:45–0:47 | `FAQ` | click | CSS grid-rows 0.45 s | CSS |
| 0:47–0:52 | `Newsletter` + `Footer` | enters viewport | headline lines rise, visual parallax scrub | GSAP |

Reduced motion: autoplay is off, packets jump without tweening, scroll scenes jump to their final state, CSS animations are neutralised.
