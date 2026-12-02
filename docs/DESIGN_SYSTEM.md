# Design system

Tokens live in `src/styles/index.css` (`:root`) and `tailwind.config.js`.

## Colour
Brand: red `#D91620`, gold `#FFC928`, orange `#FF791C`, cream `#FFF0D2`. Surfaces: light `#F5F1E8`, dark `#181512`, border `#DDD7CB`.
Flavor backgrounds: classic `#F3C72B`, onion `#278F49`, BBQ `#392321`, vinegar `#079CC9`, chilli `#D71926`, cheddar `#ED922B`, all dressed `#713D9F`, sweet BBQ `#922C50`, grilled cheese `#DDA526`.
Each flavor also defines `bg2`, `accent`, `text`, `muted` in `src/data/flavors.ts`; the active one is exposed as `--flavor-bg`, `--flavor-bg2`, `--flavor-accent`, `--flavor-text`, `--flavor-muted`. Text colour per flavor was chosen for contrast (dark ink on yellow/orange/gold, cream/white on the rest).

## Type
Display: Anton (self-hosted via @fontsource), uppercase, line-height 0.9–0.95. Outline variant `.outline-text` uses `-webkit-text-stroke`.
Body: Manrope 400–800. Labels: Space Grotesk 500, 11 px, 0.18–0.2 em tracking, uppercase.
Note: the ৳ sign is not in Anton/Manrope Latin subsets and falls back to a system font.

## Components
Pill buttons (`.btn`, 44 px, 36 px small), round icon buttons (`.icon-btn`), pill navigation with filled active pill, rounded 10–16 px cards only where the reference has them (product cards, builder panel, modals).

## Motion
`--ease-out: cubic-bezier(.22,1,.36,1)`, GSAP `power3` for choreography, `back.out` only for packets landing in the builder, `elastic` only for the ring pulse.
