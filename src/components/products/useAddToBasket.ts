import { getProduct } from '../../data/products.ts';
import { useBasketStore } from '../../stores/basketStore.ts';
import { useUiStore } from '../../stores/uiStore.ts';

/** Adds the product's default (or given) variant and shows feedback. */
export const useAddToBasket = () => {
  const add = useBasketStore((s) => s.addProduct);
  const toast = useUiStore((s) => s.showToast);
  return (productId: string, variantId?: string, quantity = 1) => {
    const p = getProduct(productId);
    if (!p) return;
    const vid = variantId ?? p.defaultVariantId;
    add(productId, vid, quantity);
    const size = p.variants.find((v) => v.id === vid)?.size;
    toast(`${p.name} ${size ?? ''} added to basket`);
  };
};
