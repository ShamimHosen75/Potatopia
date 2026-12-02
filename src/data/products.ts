import type { Product, ProductVariant } from '../types/index.ts';
import { FLAVORS } from './flavors.ts';

/**
 * DEMONSTRATION PRICING (minor units, ৳1 = 100). Editable. Not approved commercial prices.
 * | 25g ৳25 | 50g ৳50 | 100g ৳95 | 150g ৳140 | 250g ৳220 |
 */
export const DEMO_SIZES: Omit<ProductVariant, 'id'>[] = [
  { size: '25g', grams: 25, price: 2500, available: true },
  { size: '50g', grams: 50, price: 5000, available: true },
  { size: '100g', grams: 100, price: 9500, available: true },
  { size: '150g', grams: 150, price: 14000, available: true },
  { size: '250g', grams: 250, price: 22000, available: true },
];

export const PRODUCTS: Product[] = FLAVORS.map((f) => ({
  id: f.id,
  slug: f.slug,
  name: f.productName,
  flavorId: f.id,
  category: 'potato-chips',
  description: f.description,
  currency: 'BDT',
  variants: DEMO_SIZES.map((v) => ({ ...v, id: `${f.id}-${v.size}` })),
  defaultVariantId: `${f.id}-100g`,
  available: true,
  // Only fill with verified commercial information.
  verified: {},
}));

export const PRODUCT_BY_ID: Record<string, Product> = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));

export const getProduct = (id: string): Product | undefined => PRODUCT_BY_ID[id];

export const getVariant = (productId: string, variantId: string): ProductVariant | undefined =>
  PRODUCT_BY_ID[productId]?.variants.find((v) => v.id === variantId);

export const getVariantBySize = (productId: string, size: string): ProductVariant | undefined =>
  PRODUCT_BY_ID[productId]?.variants.find((v) => v.size === size);
