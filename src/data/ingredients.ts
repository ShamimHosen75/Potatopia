import type { IngredientKind } from '../types/index.ts';

export const INGREDIENT_SPRITES: Record<IngredientKind, string> = {
  'potato-slice': '/images/ingredients/potato-slice.webp',
  salt: '/images/ingredients/salt.webp',
  'onion-ring': '/images/ingredients/onion-ring.webp',
  herb: '/images/ingredients/herb.webp',
  cream: '/images/ingredients/cream.webp',
  'bbq-spice': '/images/ingredients/bbq-spice.webp',
  smoke: '/images/ingredients/smoke.webp',
  'vinegar-drop': '/images/ingredients/vinegar-drop.webp',
  chilli: '/images/ingredients/chilli.webp',
  'chilli-flake': '/images/ingredients/chilli-flake.webp',
  cheese: '/images/ingredients/cheese.webp',
  pepper: '/images/ingredients/pepper.webp',
  'sauce-drop': '/images/ingredients/sauce-drop.webp',
};

export const CHIP_SPRITES = [1, 2, 3, 4].map((i) => `/images/ingredients/chip-${i}.webp`);
