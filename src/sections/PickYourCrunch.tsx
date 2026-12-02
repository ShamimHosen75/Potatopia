import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Eye, Plus, RefreshCw } from 'lucide-react';
import { PRODUCTS } from '../data/products.ts';
import { FLAVOR_BY_ID } from '../data/flavors.ts';
import { useUiStore } from '../stores/uiStore.ts';
import { useAddToBasket } from '../components/products/useAddToBasket.ts';
import { formatMoney } from '../utils/money.ts';
import { track } from '../services/analytics.ts';

/** Horizontal "hanging" exhibition. Lightweight DOM/CSS 3D: no WebGL per packet. */
export const PickYourCrunch = () => {
  const track_ = useRef<HTMLDivElement>(null);
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});
  const openQuickView = useUiStore((s) => s.openQuickView);
  const addToBasket = useAddToBasket();
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const [dragging, setDragging] = useState(false);

  const scrollBy = (dir: number) => {
    const el = track_.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.6, behavior: 'smooth' });
  };

  const onDown = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return; // touch uses native scrolling
    drag.current = { x: e.clientX, left: track_.current?.scrollLeft ?? 0, moved: false };
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || !track_.current) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 5 && !d.moved) {
      d.moved = true;
      setDragging(true);
    }
    if (d.moved) track_.current.scrollLeft = d.left - dx;
  };
  const onUp = () => {
    const moved = drag.current?.moved;
    drag.current = null;
    setDragging(false);
    if (moved) {
      // swallow the click that follows a drag
      const stop = (ev: Event) => {
        ev.stopPropagation();
        ev.preventDefault();
      };
      window.addEventListener('click', stop, { capture: true, once: true });
      setTimeout(() => window.removeEventListener('click', stop, { capture: true }), 0);
    }
  };

  return (
    <section id="pick" className="section crunch" data-nav-tone="light" data-nav="flavors" aria-labelledby="pick-title">
      <div className="section-head">
        <div>
          <p className="eyebrow">04 — Hang out with the range</p>
          <h2 id="pick-title" className="section-title">
            Pick your
            <br />
            crunch.
          </h2>
        </div>
        <p className="section-sub">
          Drag the rail to browse. Tap a bag to flip it and see the back. Hit + to add it to your basket.
        </p>
      </div>
      <div className="rail">
        <div
          ref={track_}
          className={`track${dragging ? ' dragging' : ''}`}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerLeave={onUp}
          tabIndex={0}
          aria-label="Product rail, scroll horizontally"
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') scrollBy(1);
            if (e.key === 'ArrowLeft') scrollBy(-1);
          }}
        >
          {PRODUCTS.map((p, i) => {
            const f = FLAVOR_BY_ID[p.flavorId];
            const v = p.variants.find((x) => x.id === p.defaultVariantId)!;
            const isFlipped = !!flipped[p.id];
            return (
              <div className="hang" key={p.id} style={{ ['--d' as string]: `${-i * 0.6}s` }}>
                <span className="clip" aria-hidden />
                <div className="swing">
                  <button
                    className={`flip${isFlipped ? ' flipped' : ''}`}
                    onClick={() => {
                      setFlipped((s) => ({ ...s, [p.id]: !s[p.id] }));
                      track('product_rotate', { item_id: p.id, surface: 'rail' });
                    }}
                    aria-pressed={isFlipped}
                    aria-label={`${p.name}: show ${isFlipped ? 'front' : 'back'} of packet`}
                  >
                    <span className="flip-inner">
                      <img src={f.images.front} alt="" loading="lazy" />
                      <img className="back" src={f.images.back} alt="" loading="lazy" />
                    </span>
                  </button>
                </div>
                <span className="name">{f.flavorName}</span>
                <span className="row">
                  <span>{formatMoney(v.price)}</span>
                  <button
                    className="icon-btn"
                    style={{ width: 30, height: 30 }}
                    onClick={() => setFlipped((s) => ({ ...s, [p.id]: !s[p.id] }))}
                    aria-label={`Flip ${p.name}`}
                  >
                    <RefreshCw size={13} />
                  </button>
                  <button
                    className="icon-btn"
                    style={{ width: 30, height: 30 }}
                    onClick={() => openQuickView(p.id)}
                    aria-label={`Quick view ${p.name}`}
                  >
                    <Eye size={13} />
                  </button>
                  <button
                    className="icon-btn"
                    style={{ width: 30, height: 30, background: '#181512', color: '#fff', borderColor: '#181512' }}
                    onClick={() => addToBasket(p.id)}
                    aria-label={`Add ${p.name} to basket`}
                  >
                    <Plus size={14} />
                  </button>
                </span>
              </div>
            );
          })}
        </div>
      </div>
      <div className="rail-controls">
        <span className="label">Drag · Swipe · Flip</span>
        <span style={{ display: 'flex', gap: 8 }}>
          <button className="icon-btn" onClick={() => scrollBy(-1)} aria-label="Scroll left">
            <ArrowLeft size={16} />
          </button>
          <button className="icon-btn" onClick={() => scrollBy(1)} aria-label="Scroll right">
            <ArrowRight size={16} />
          </button>
        </span>
      </div>
    </section>
  );
};
