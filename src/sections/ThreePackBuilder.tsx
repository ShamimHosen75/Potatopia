import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Plus, RotateCcw, ShoppingBasket, X } from 'lucide-react';
import { FLAVORS, FLAVOR_BY_ID } from '../data/flavors.ts';
import { DEMO_SIZES, getProduct } from '../data/products.ts';
import { STORE } from '../config/store.ts';
import { filledCount, useBundleStore } from '../stores/bundleStore.ts';
import { useBasketStore } from '../stores/basketStore.ts';
import { useUiStore } from '../stores/uiStore.ts';
import { bundleSlotsSum, bundleUnitPrice, isValidBundle } from '../utils/pricing.ts';
import { formatMoney } from '../utils/money.ts';
import { useReducedMotion } from '../hooks/useMedia.ts';
import { track } from '../services/analytics.ts';

const SLOT_POSE = [
  { rotate: -7, y: 10 },
  { rotate: 2, y: -8 },
  { rotate: 8, y: 14 },
];

export const ThreePackBuilder = () => {
  const { slots, size, setSize, add, replace, remove, reset } = useBundleStore();
  const addBundle = useBasketStore((s) => s.addBundle);
  const toast = useUiStore((s) => s.showToast);
  const reduced = useReducedMotion();
  const [replaceIdx, setReplaceIdx] = useState<number | null>(null);
  const slotImgs = useRef<(HTMLImageElement | null)[]>([]);
  const pending = useRef<{ index: number; from: DOMRect } | null>(null);
  const count = filledCount(slots);
  const complete = count === 3;

  const pick = (productId: string, e: React.MouseEvent<HTMLButtonElement>) => {
    const from = (e.currentTarget.querySelector('img') ?? e.currentTarget).getBoundingClientRect();
    let index: number;
    if (replaceIdx !== null) {
      replace(replaceIdx, productId);
      index = replaceIdx;
      setReplaceIdx(null);
    } else {
      index = add(productId);
    }
    if (index >= 0) pending.current = { index, from };
  };

  // FLIP: fly the packet from the picker thumbnail into its slot.
  useLayoutEffect(() => {
    const p = pending.current;
    pending.current = null;
    if (!p) return;
    const img = slotImgs.current[p.index];
    if (!img) return;
    const pose = SLOT_POSE[p.index];
    if (reduced) {
      gsap.set(img, { rotation: pose.rotate, y: pose.y });
      return;
    }
    const to = img.getBoundingClientRect();
    const dx = p.from.left + p.from.width / 2 - (to.left + to.width / 2);
    const dy = p.from.top + p.from.height / 2 - (to.top + to.height / 2);
    gsap.fromTo(
      img,
      { x: dx, y: dy, scale: p.from.width / to.width, rotation: -25, opacity: 0.6 },
      { x: 0, y: pose.y, scale: 1, rotation: pose.rotate, opacity: 1, duration: 0.85, ease: 'back.out(1.4)' },
    );
  }, [slots, reduced]);

  const onRemove = (i: number) => {
    const img = slotImgs.current[i];
    if (!img || reduced) return remove(i);
    gsap.to(img, {
      y: 120,
      rotation: 25,
      opacity: 0,
      scale: 0.8,
      duration: 0.4,
      ease: 'power2.in',
      onComplete: () => remove(i),
    });
  };

  const onAdd = () => {
    if (!isValidBundle(slots)) return;
    if (addBundle(slots)) {
      track('bundle_create', { slots: slots.map((s) => s.productId) });
      toast('Your 3-pack is in the basket');
      if (!reduced) {
        gsap.to(slotImgs.current, {
          y: -40,
          opacity: 0,
          stagger: 0.08,
          duration: 0.45,
          ease: 'power2.in',
          onComplete: reset,
        });
      } else reset();
    }
  };

  const status = complete ? 'Your 3-pack is ready' : count === 0 ? 'Pick 3 bags' : `Pick ${3 - count} more`;
  const price = complete && isValidBundle(slots) ? bundleUnitPrice(slots) : bundleSlotsSum(slots);

  return (
    <section id="build" className="builder-wrap" data-nav-tone="light" data-nav="build" aria-labelledby="build-title">
      <div className={`builder${complete ? ' complete' : ''}`}>
        <div>
          <p className="eyebrow">03 — Your bundle, your rules</p>
          <h2 id="build-title">
            Build your
            <br />
            3-pack.
            <br />
            <span className="outline-text">Make it you.</span>
          </h2>
          <p style={{ fontSize: 14, opacity: 0.75, maxWidth: 360, lineHeight: 1.5, margin: '0 0 18px' }}>
            Pick any three bags. Repeat your favourite if you like. Tap a filled slot to swap it.
          </p>
          <div className="picker" role="group" aria-label="Choose flavors for your 3-pack">
            {FLAVORS.map((f) => {
              const n = slots.filter((s) => s?.productId === f.id).length;
              const disabled =
                (complete && replaceIdx === null) || (!STORE.bundleAllowDuplicates && n > 0 && replaceIdx === null);
              return (
                <button
                  key={f.id}
                  onClick={(e) => pick(f.id, e)}
                  disabled={disabled}
                  aria-label={`Add ${f.productName} to 3-pack${n ? `, ${n} selected` : ''}`}
                >
                  {n > 0 && <span className="count">{n}</span>}
                  <img src={f.images.thumb} alt="" />
                  <span className="nm">{f.productName}</span>
                  <span className="plus" aria-hidden>
                    <Plus size={11} />
                  </span>
                </button>
              );
            })}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 16, flexWrap: 'wrap' }}>
            <label className="label" htmlFor="bundle-size" style={{ opacity: 0.7 }}>
              Packet size
            </label>
            <div className="sizes" id="bundle-size" role="group" aria-label="Packet size for the 3-pack">
              {DEMO_SIZES.slice(0, 3).map((s) => (
                <button
                  key={s.size}
                  aria-pressed={size === s.size}
                  onClick={() => setSize(s.size)}
                  style={{
                    borderColor: '#fff',
                    color: size === s.size ? '#181512' : '#fff',
                    background: size === s.size ? '#fff' : 'transparent',
                    padding: '6px 12px',
                  }}
                >
                  {s.size}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="builder-stage">
          <div className="slots">
            {slots.map((s, i) => {
              const f = s ? FLAVOR_BY_ID[getProduct(s.productId)!.flavorId] : null;
              return (
                <div className="slot" key={i}>
                  <span className="ghost" aria-hidden>
                    {i + 1}
                  </span>
                  {f && (
                    <>
                      <button
                        onClick={() => setReplaceIdx(replaceIdx === i ? null : i)}
                        aria-label={`Slot ${i + 1}: ${f.productName}. ${replaceIdx === i ? 'Choose a flavor to replace it' : 'Replace'}`}
                        aria-pressed={replaceIdx === i}
                        style={{
                          position: 'absolute',
                          inset: 0,
                          background: 'none',
                          border: 0,
                          padding: 0,
                          cursor: 'pointer',
                          outline: replaceIdx === i ? '2px dashed var(--brand-gold)' : undefined,
                          borderRadius: 12,
                        }}
                      >
                        <img ref={(el) => (slotImgs.current[i] = el)} className="placed" src={f.images.front} alt="" />
                      </button>
                      <button
                        className="remove"
                        onClick={() => onRemove(i)}
                        aria-label={`Remove ${f.productName} from slot ${i + 1}`}
                      >
                        <X size={14} />
                      </button>
                      {replaceIdx === i && <span className="replace-hint">Pick a new flavor</span>}
                    </>
                  )}
                </div>
              );
            })}
          </div>
          <div className="builder-bar">
            <span className="status" aria-live="polite">
              {status} · {count}/3
            </span>
            <span className="price" aria-label="Bundle price">
              {formatMoney(price)}
            </span>
            <button
              className="icon-btn"
              style={{ width: 40, height: 40 }}
              onClick={() => {
                reset();
                setReplaceIdx(null);
              }}
              disabled={!count}
              aria-label="Reset selection"
            >
              <RotateCcw size={16} />
            </button>
            <button
              className={`btn builder-cta ${complete ? 'btn-light' : 'btn-red'}`}
              onClick={onAdd}
              disabled={!complete}
            >
              <ShoppingBasket size={16} /> {complete ? 'Add 3-pack to basket' : `Pick ${3 - count} more`}
            </button>
          </div>
          <p className="note" style={{ textAlign: 'center', marginTop: 10, color: '#fff' }}>
            Bundle price = sum of the three packet prices
            {STORE.bundleDiscount ? ' minus the approved bundle discount' : ' (no bundle discount configured)'}.
          </p>
        </div>
      </div>
    </section>
  );
};
