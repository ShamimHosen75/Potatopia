# Reference analysis

## Sources actually inspected

| Source | Status |
|---|---|
| Reference recording `output_progressive_a726bc34-….mp4` (52.5 s, 1128×640, 30 fps) | Fully analysed. Extracted at 1 fps for the whole clip plus 5 fps around the hero transition (3.6–4.8 s) with FFmpeg. |
| Live site https://web-lays.netlify.app/ | **Not reachable from the build sandbox** (the network proxy refused the host), and the browser extension / device bridge were offline during this session. Nothing on this page is based on the live DOM or source code. |
| Three SVGs supplied in the project files (`download*.svg`) | Inspected. They are the reference's bowl (back + front layers) and two orbiting ingredient icons. They show that the reference draws its bowl and orbiting ingredients as **inline SVG**, not WebGL. Not reused. |
| Lay's packet front/back PNGs | Used only to understand layout, colour blocking and back-panel structure. Not shipped. |
| Potatopia logo (`image 2.png`) and "P" favicon (`image.png`) | Used as supplied. Background removed from the logo with an edge flood-fill (interior whites preserved). |

Re-verify the technology notes below against the live site when network access is available; they are inferences from video only.

## Section-by-section findings (from the recording)

| Time | Section | Observed layout and behaviour | Likely technique (inferred) |
|---|---|---|---|
| 0:00–0:05 | Hero carousel | 9 packets on a shallow arc, active packet centred and largest (≈15.5 % of viewport width), 4 packets either side, scale falling to ≈0.5, outward tilt up to ≈17°, slight downward drop at the edges. Concentric circles behind (inner disc ≈30 % vw, ring ≈46 % vw, outer rings beyond). Large condensed flavour title (≈7 % of viewport height) under a small eyebrow, prev / ↗ / next controls, 9 pagination dots, outline index numeral ("07") bottom-right, "Scroll to explore" bottom-left, Autoplay toggle bottom-right. Flavour change: ≈0.9 s eased slide of every packet, background colour cross-fade, title blurs out and the new one rises in. Ring wraps around (circular). | 2D product renders positioned with CSS transforms; colour via CSS variables. No sign of WebGL in the hero. |
| 0:06–0:14 | Packet story ("Built to protect", "Good things start in the ground", "Cut paper-thin") | Full-bleed flavour colour, big packet centred, headline left, small note right with a leader line, chapter dots on the right, giant outline numeral behind. Scrolling rotates the packet front → side (thin profile) → back → front with a 3D tilt. | The thin side view suggests a real 3D object or a two-face CSS 3D card. Implemented here as genuine WebGL geometry. |
| 0:15–0:18 | Transition | Packet shrinks while red "chip" flakes stream past, then the packet lands into the product grid. | Particle layer + scroll scrub. Implemented as instanced 3D chips around the packet. |
| 0:18–0:21 | "Grab a bag" grid | 5-column grid of rounded colour cards, flavour name top, packet centred, small + button bottom-right. | DOM. |
| 0:21–0:33 | Build your 3-pack | Dark rounded panel with a warm radial glow, heading left with outline third line, 5+4 mini packet picker, three numbered ghost slots right, bottom bar "Pick 3 bags … 0/3". Picked packets fly into slots with rotation; full pack enables "Add to basket"; reset empties slots. A black floating pill under the panel shows basket progress. | DOM + JS animation. |
| 0:33–0:39 | Pick your crunch | Packets hang from clips on a horizontal wire, gentle swing, names under each, drag to scroll, prev/next arrows. One packet flips to its back on click. | DOM / CSS 3D. |
| 0:39–0:44 | Good times. By the bowlful. | Warm gold wall, wooden tabletop strip, transparent bowl. Packet enters, tilts over the bowl, chips stream out and fill the bowl. "Replay" control bottom-left. | Bowl is SVG (supplied files). Packet + chips likely DOM/canvas. Implemented here in WebGL with a physical glass material. |
| 0:45–0:47 | Q&A | Giant "Q&A" left, accordion right with thin rules and + icons on warm off-white. | DOM. |
| 0:47–0:52 | Newsletter + footer | Red-to-black gradient, "First dibs on new flavors", underline email field with round submit, floating packet + chillies + chips right; footer continues with oversized outline wordmark, logo, two link columns, legal row. | DOM + CSS. |

Persistent UI: small logo left, centred pill navigation with an active pill, right-side sound toggle, basket and a pink CTA pill.
