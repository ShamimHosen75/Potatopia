import { FLAVOR_BY_ID } from '../../data/flavors.ts';
import { getProduct } from '../../data/products.ts';
import { useBasketStore } from '../../stores/basketStore.ts';
import { useUiStore } from '../../stores/uiStore.ts';
import { itemCount, subtotal } from '../../utils/pricing.ts';
import { formatMoney } from '../../utils/money.ts';

/** Compact floating basket summary (inspired by the reference's bottom pill). */
export const BasketPill = () => {
  const lines = useBasketStore((s) => s.lines);
  const open = useUiStore((s) => s.openBasket);
  const hidden = useUiStore((s) => s.basketOpen || s.checkoutOpen);
  if (!lines.length || hidden) return null;
  const ids = lines
    .flatMap((l) => (l.kind === 'product' ? [l.productId] : l.slots.map((s) => s.productId)))
    .slice(0, 3);
  return (
    <button className="basket-pill" onClick={open} aria-label="Open basket">
      <span className="thumbs" aria-hidden>
        {ids.map((id, i) => (
          <img key={i} src={FLAVOR_BY_ID[getProduct(id)!.flavorId].images.thumb} alt="" />
        ))}
      </span>
      <span className="txt">
        Your crunch basket · {itemCount(lines)} · {formatMoney(subtotal(lines))}
      </span>
      <span className="go">View</span>
    </button>
  );
};
