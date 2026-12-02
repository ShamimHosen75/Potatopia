import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Minus, Plus, RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react';
import { getProduct } from '../../data/products.ts';
import { FLAVOR_BY_ID } from '../../data/flavors.ts';
import { useUiStore } from '../../stores/uiStore.ts';
import { useBasketStore } from '../../stores/basketStore.ts';
import { useModal } from '../../hooks/useModal.ts';
import { useWebGL } from '../../hooks/useWebGL.ts';
import { formatMoney } from '../../utils/money.ts';
import { clampQuantity } from '../../utils/pricing.ts';
import { buildOrderMessage, whatsappUrl } from '../../utils/whatsapp.ts';
import { isWhatsappConfigured } from '../../config/store.ts';
import { productKey } from '../../utils/basketLines.ts';
import { SceneErrorBoundary } from '../three/SceneErrorBoundary.tsx';
import { track } from '../../services/analytics.ts';
import type { ViewerControl } from '../../scenes/ProductViewerScene.tsx';

const ProductViewerScene = lazy(() => import('../../scenes/ProductViewerScene.tsx'));
type View = 'front' | 'back' | '3d';

export const QuickView = () => {
  const id = useUiStore((s) => s.quickViewId);
  const close = useUiStore((s) => s.closeQuickView);
  const openCheckout = useUiStore((s) => s.openCheckout);
  const toast = useUiStore((s) => s.showToast);
  const addProduct = useBasketStore((s) => s.addProduct);
  const ref = useRef<HTMLDivElement>(null);
  const webgl = useWebGL();
  const product = id ? getProduct(id) : undefined;
  const [variantId, setVariantId] = useState('');
  const [qty, setQty] = useState(1);
  const [view, setView] = useState<View>('front');
  const control = useRef<ViewerControl>({ targetY: 0, targetX: 0, zoom: 1, auto: true }).current;
  useModal(ref, !!product, close);

  useEffect(() => {
    if (!product) return;
    setVariantId(product.defaultVariantId);
    setQty(1);
    setView('front');
    Object.assign(control, { targetY: 0, targetX: 0, zoom: 1, auto: true });
    track('view_item', { item_id: product.id });
  }, [product, control]);

  if (!product) return null;
  const f = FLAVOR_BY_ID[product.flavorId];
  const variant = product.variants.find((v) => v.id === variantId) ?? product.variants[0];
  const total = variant.price * qty;

  const add = () => {
    addProduct(product.id, variant.id, qty);
    toast(`${product.name} ${variant.size} × ${qty} added to basket`);
  };
  const waLink = whatsappUrl(
    buildOrderMessage(
      [
        {
          kind: 'product',
          key: productKey(product.id, variant.id),
          productId: product.id,
          variantId: variant.id,
          quantity: qty,
        },
      ],
      null,
      null,
    ),
  );

  const setPreset = (y: number) => {
    control.auto = false;
    control.targetX = 0;
    const turns = Math.round(control.targetY / (Math.PI * 2));
    control.targetY = turns * Math.PI * 2 + y;
    track('product_rotate', { item_id: product.id, preset: y });
  };

  return (
    <>
      <div className="overlay" onClick={close} />
      <div className="modal" ref={ref} role="dialog" aria-modal="true" aria-labelledby="qv-title">
        <button className="icon-btn modal-close" onClick={close} aria-label="Close product details">
          <X size={18} />
        </button>
        <div className="qv">
          <div
            className="qv-visual"
            style={{ ['--qv-bg' as string]: f.theme.bg, ['--qv-text' as string]: f.theme.text }}
          >
            <div className="stage">
              {view === '3d' && webgl ? (
                <SceneErrorBoundary fallback={<img src={f.images.front} alt={`${product.name} packet front`} />}>
                  <Suspense fallback={<img src={f.images.front} alt="" />}>
                    <div style={{ position: 'absolute', inset: 0 }}>
                      <ProductViewerScene flavor={f} control={control} />
                    </div>
                  </Suspense>
                </SceneErrorBoundary>
              ) : (
                <img
                  src={view === 'back' ? f.images.back : f.images.front}
                  alt={`${product.name} packet ${view === 'back' ? 'back' : 'front'} (illustrative)`}
                />
              )}
            </div>
            <div className="qv-tabs" role="group" aria-label="Packet view">
              {(['front', 'back', '3d'] as View[]).map((v) =>
                v === '3d' && !webgl ? null : (
                  <button key={v} aria-pressed={view === v} onClick={() => setView(v)}>
                    <span>{v === '3d' ? '360° 3D' : v === 'front' ? 'Front' : 'Back'}</span>
                  </button>
                ),
              )}
              {view === '3d' && (
                <>
                  <button onClick={() => setPreset(0)}>
                    <span>Front</span>
                  </button>
                  <button onClick={() => setPreset(Math.PI / 2)}>
                    <span>Side</span>
                  </button>
                  <button onClick={() => setPreset(Math.PI)}>
                    <span>Back</span>
                  </button>
                  <button onClick={() => (control.auto = !control.auto)}>
                    <span>Spin</span>
                  </button>
                  <button aria-label="Zoom in" onClick={() => (control.zoom = Math.min(1.6, control.zoom + 0.15))}>
                    <ZoomIn size={13} />
                  </button>
                  <button aria-label="Zoom out" onClick={() => (control.zoom = Math.max(0.7, control.zoom - 0.15))}>
                    <ZoomOut size={13} />
                  </button>
                  <button
                    aria-label="Reset view"
                    onClick={() => Object.assign(control, { targetY: 0, targetX: 0, zoom: 1, auto: false })}
                  >
                    <RotateCcw size={13} />
                  </button>
                </>
              )}
            </div>
            {view === '3d' && (
              <p className="label" style={{ textAlign: 'center', margin: '0 0 12px', opacity: 0.7 }}>
                Drag to rotate · scroll to zoom
              </p>
            )}
          </div>
          <div className="qv-info">
            <p className="eyebrow">{f.flavorName}</p>
            <h2 id="qv-title">{product.name}</h2>
            <p style={{ margin: 0, lineHeight: 1.55 }}>{product.description}</p>
            <div>
              <p className="label" style={{ margin: '0 0 8px' }}>
                Packet size
              </p>
              <div className="sizes" role="group" aria-label="Packet size">
                {product.variants.map((v) => (
                  <button
                    key={v.id}
                    aria-pressed={v.id === variant.id}
                    disabled={!v.available}
                    onClick={() => setVariantId(v.id)}
                  >
                    {v.size}
                  </button>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
              <span className="price-big" aria-live="polite">
                {formatMoney(total)}
              </span>
              <div className="qty" role="group" aria-label="Quantity" style={{ marginTop: 0 }}>
                <button onClick={() => setQty((q) => clampQuantity(q - 1))} aria-label="Decrease quantity">
                  <Minus size={13} />
                </button>
                <span>{qty}</span>
                <button onClick={() => setQty((q) => clampQuantity(q + 1))} aria-label="Increase quantity">
                  <Plus size={13} />
                </button>
              </div>
              <span className="demo-badge">Demo price · {formatMoney(variant.price)} each</span>
            </div>
            <p className="note" style={{ margin: 0 }}>
              {variant.available ? 'Availability confirmed by Potatopia when you order.' : 'Currently unavailable.'}
            </p>
            <div className="cta-row">
              <button className="btn btn-dark" onClick={add} disabled={!variant.available}>
                Add to basket
              </button>
              <button
                className="btn btn-red"
                disabled={!variant.available}
                onClick={() => {
                  addProduct(product.id, variant.id, qty);
                  close();
                  openCheckout();
                }}
              >
                Buy now
              </button>
              {waLink ? (
                <a
                  className="btn btn-whatsapp"
                  href={waLink}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => track('whatsapp_order_click', { item_id: product.id })}
                >
                  Order on WhatsApp
                </a>
              ) : (
                <button className="btn btn-whatsapp" disabled title="WhatsApp number not configured yet">
                  Order on WhatsApp
                </button>
              )}
            </div>
            {!isWhatsappConfigured() && (
              <p className="note" style={{ margin: 0 }}>
                WhatsApp ordering activates once the business number is configured. You can still use Buy now to prepare
                and copy your order.
              </p>
            )}
            <dl className="info-table">
              <div>
                <dt>Flavour motifs</dt>
                <dd>{f.ingredientMotifs} (artwork only)</dd>
              </div>
              <div>
                <dt>Ingredients</dt>
                <dd>{product.verified.ingredients ?? 'Awaiting verified information'}</dd>
              </div>
              <div>
                <dt>Nutrition</dt>
                <dd>
                  {product.verified.nutrition?.map((n) => `${n.label}: ${n.value}`).join(', ') ??
                    'Awaiting approved information'}
                </dd>
              </div>
              <div>
                <dt>Allergens</dt>
                <dd>{product.verified.allergens ?? 'Awaiting verified information'}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </>
  );
};
