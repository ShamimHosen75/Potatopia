import { useRef } from 'react';
import { Minus, Plus, ShoppingBasket, X } from 'lucide-react';
import { useBasketStore } from '../../stores/basketStore.ts';
import { useUiStore } from '../../stores/uiStore.ts';
import { FLAVOR_BY_ID } from '../../data/flavors.ts';
import { getProduct, getVariant } from '../../data/products.ts';
import { lineTotal, lineUnitPrice, orderTotals } from '../../utils/pricing.ts';
import { formatMoney } from '../../utils/money.ts';
import { useModal } from '../../hooks/useModal.ts';
import { LineThumb } from './LineThumb.tsx';
import { track } from '../../services/analytics.ts';

export const BasketDrawer = () => {
  const open = useUiStore((s) => s.basketOpen);
  const close = useUiStore((s) => s.closeBasket);
  const openCheckout = useUiStore((s) => s.openCheckout);
  const { lines, setQuantity, removeLine, clear } = useBasketStore();
  const ref = useRef<HTMLDivElement>(null);
  useModal(ref, open, close);
  if (!open) return null;
  const t = orderTotals(lines, null);

  return (
    <>
      <div className="overlay" onClick={close} />
      <aside className="drawer" ref={ref} role="dialog" aria-modal="true" aria-label="Your basket">
        <div className="drawer-head">
          <h2>Your basket</h2>
          <button className="icon-btn" onClick={close} aria-label="Close basket">
            <X size={18} />
          </button>
        </div>
        <div className="drawer-body">
          {lines.length === 0 ? (
            <div
              style={{ textAlign: 'center', padding: '60px 10px', display: 'grid', gap: 12, justifyItems: 'center' }}
            >
              <ShoppingBasket size={36} />
              <p style={{ fontWeight: 800, margin: 0 }}>Your basket is empty.</p>
              <p className="note">Pick a flavour or build a 3-pack to get crunching.</p>
              <a href="#flavors" className="btn btn-dark btn-sm" onClick={close}>
                Browse flavors
              </a>
            </div>
          ) : (
            lines.map((l) => (
              <div className="line" key={l.key}>
                <LineThumb line={l} />
                <div>
                  {l.kind === 'product' ? (
                    <>
                      <h3>{getProduct(l.productId)?.name}</h3>
                      <div className="sub">
                        {FLAVOR_BY_ID[getProduct(l.productId)!.flavorId].flavorName} ·{' '}
                        {getVariant(l.productId, l.variantId)?.size}
                        <br />
                        {formatMoney(lineUnitPrice(l))} each
                      </div>
                    </>
                  ) : (
                    <>
                      <h3>Custom 3-Pack</h3>
                      <div className="sub">
                        {l.slots.map((s, i) => (
                          <div key={i}>
                            {i + 1}. {getProduct(s.productId)?.name} ({getVariant(s.productId, s.variantId)?.size})
                          </div>
                        ))}
                        {formatMoney(lineUnitPrice(l))} per bundle
                      </div>
                    </>
                  )}
                  <div className="qty" role="group" aria-label="Quantity">
                    <button
                      onClick={() => (l.quantity <= 1 ? removeLine(l.key) : setQuantity(l.key, l.quantity - 1))}
                      aria-label="Decrease quantity"
                    >
                      <Minus size={13} />
                    </button>
                    <span aria-live="polite">{l.quantity}</span>
                    <button onClick={() => setQuantity(l.key, l.quantity + 1)} aria-label="Increase quantity">
                      <Plus size={13} />
                    </button>
                  </div>
                </div>
                <div className="right">
                  <span>{formatMoney(lineTotal(l))}</span>
                  <button className="link-btn" onClick={() => removeLine(l.key)}>
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
        {lines.length > 0 && (
          <div className="drawer-foot">
            <div className="totals">
              <div>
                <span>Subtotal</span>
                <span>{formatMoney(t.subtotal)}</span>
              </div>
              <div>
                <span>Delivery</span>
                <span>To be confirmed</span>
              </div>
              <div className="grand">
                <span>Estimated total</span>
                <span>{formatMoney(t.total)} + delivery</span>
              </div>
            </div>
            <button
              className="btn btn-red"
              onClick={() => {
                track('begin_checkout', { lines: lines.length });
                openCheckout();
              }}
            >
              Checkout · Cash on Delivery
            </button>
            <button
              className="btn btn-whatsapp"
              onClick={() => {
                track('begin_checkout', { lines: lines.length, via: 'whatsapp' });
                openCheckout();
              }}
            >
              Order on WhatsApp
            </button>
            <button className="link-btn" onClick={clear} style={{ justifySelf: 'center' }}>
              Clear basket
            </button>
          </div>
        )}
      </aside>
    </>
  );
};
