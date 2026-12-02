/** Shared domain types for Potatopia. */

export type FlavorId =
  | 'golden-classic'
  | 'garden-cream'
  | 'smokehouse-bbq'
  | 'ocean-tang'
  | 'inferno-crunch'
  | 'cheddar-melt'
  | 'ultimate-mix'
  | 'sweet-heat-bbq'
  | 'golden-grilled-cheese';

export type IngredientKind =
  | 'potato-slice'
  | 'salt'
  | 'onion-ring'
  | 'herb'
  | 'cream'
  | 'bbq-spice'
  | 'smoke'
  | 'vinegar-drop'
  | 'chilli'
  | 'chilli-flake'
  | 'cheese'
  | 'pepper'
  | 'sauce-drop';

export type LightingPreset = 'warm' | 'fresh' | 'smoky' | 'cool' | 'hot' | 'royal';

export interface FlavorTheme {
  /** Primary page background while the flavor is active. */
  bg: string;
  /** Secondary background (rings, gradients). */
  bg2: string;
  /** Accent used for buttons and highlights. */
  accent: string;
  /** Foreground text colour on `bg`. */
  text: string;
  /** Muted foreground used for secondary labels. */
  muted: string;
}

export interface PackagingStyle {
  /** Main bag colour. */
  base: string;
  /** Darker shade used for edges and seals. */
  shade: string;
  /** Lighter highlight colour. */
  light: string;
  /** Flavor name colour on the bag. */
  nameFill: string;
  /** Ribbon / banner colour behind the flavor name. */
  ribbon: string;
}

export interface Flavor {
  id: FlavorId;
  index: number;
  slug: string;
  /** Proposed product name, e.g. "Golden Classic". Editable demo data. */
  productName: string;
  /** Flavor descriptor, e.g. "Classic Salted". */
  flavorName: string;
  /** Short supporting line shown in the hero. */
  tagline: string;
  description: string;
  theme: FlavorTheme;
  packaging: PackagingStyle;
  ingredients: IngredientKind[];
  /** Human readable list of the visual ingredient motifs (not a verified ingredient list). */
  ingredientMotifs: string;
  lighting: LightingPreset;
  images: {
    front: string;
    back: string;
    thumb: string;
  };
  /** Optional GLB model. When absent the procedural ChipBagModel is used. */
  model?: string;
}

export type CurrencyCode = 'BDT';

export interface ProductVariant {
  id: string;
  /** Label such as "100g". */
  size: string;
  grams: number;
  /** Price in minor units (poisha). */
  price: number;
  available: boolean;
}

/** Fields that must only be filled with verified commercial information. */
export interface VerifiedProductInfo {
  ingredients?: string;
  nutrition?: { label: string; value: string }[];
  allergens?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  flavorId: FlavorId;
  category: 'potato-chips';
  description: string;
  currency: CurrencyCode;
  variants: ProductVariant[];
  defaultVariantId: string;
  available: boolean;
  verified: VerifiedProductInfo;
}

export interface BasketProductLine {
  kind: 'product';
  /** Stable line key: productId:variantId */
  key: string;
  productId: string;
  variantId: string;
  quantity: number;
}

export interface BundleSlot {
  productId: string;
  variantId: string;
}

export interface BasketBundleLine {
  kind: 'bundle';
  /** Stable key derived from the slot configuration. */
  key: string;
  slots: [BundleSlot, BundleSlot, BundleSlot];
  quantity: number;
}

export type BasketLine = BasketProductLine | BasketBundleLine;

export interface CustomerDetails {
  name: string;
  phone: string;
  district: string;
  area: string;
  address: string;
  notes?: string;
}

export type PaymentMethod = 'cod';
