import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Eye, Plus } from 'lucide-react';
import { FLAVORS, FLAVOR_BY_ID } from '../data/flavors.ts';
import { PRODUCTS } from '../data/products.ts';
import { useUiStore } from '../stores/uiStore.ts';
import { formatMoney } from '../utils/money.ts';
import { useAddToBasket } from '../components/products/useAddToBasket.ts';
import { useReducedMotion } from '../hooks/useMedia.ts';

gsap.registerPlugin(ScrollTrigger);

const FILTERS = [
  { id: 'all', label: 'All', match: () => true },
  {
    id: 'classic',
    label: 'Classic & Tangy',
    match: (id: string) => ['golden-classic', 'ocean-tang', 'garden-cream'].includes(id),
  },
  {
    id: 'bbq',
    label: 'Smoky & BBQ',
    match: (id: string) => ['smokehouse-bbq', 'sweet-heat-bbq', 'ultimate-mix'].includes(id),
  },
  { id: 'cheese', label: 'Cheesy', match: (id: string) => ['cheddar-melt', 'golden-grilled-cheese'].includes(id) },
  { id: 'hot', label: 'Hot', match: (id: string) => ['inferno-crunch', 'sweet-heat-bbq'].includes(id) },
];

export const FlavorCollection = () => {
  const openQuickView = useUiStore((s) => s.openQuickView);
  const addToBasket = useAddToBasket();
  const [filter, setFilter] = useState('all');
  const grid = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const products = useMemo(() => PRODUCTS.filter((p) => FILTERS.find((f) => f.id === filter)!.match(p.id)), [filter]);

  useEffect(() => {
    if (reduced || !grid.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.flavor-card', {
        y: 80,
        opacity: 0,
        rotate: (i) => (i % 2 ? 3 : -3),
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.06,
        scrollTrigger: { trigger: grid.current, start: 'top 85%', once: true },
      });
    }, grid);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="flavors"
      className="section collection"
      data-nav-tone="light"
      data-nav="flavors"
      aria-labelledby="flavors-title"
    >
      <div className="section-head">
        <div>
          <p className="eyebrow">02 — The full line-up</p>
          <h2 id="flavors-title" className="section-title">
            A world of flavour.
            <br />
            <span className="outline-text">In every bag.</span>
          </h2>
        </div>
        <div style={{ display: 'grid', gap: 12, justifyItems: 'end' }}>
          <p className="section-sub">Nine bold Potatopia flavours. Tap a bag for details, sizes and 3D view.</p>
          <div className="collection-filter" role="group" aria-label="Filter flavors">
            {FILTERS.map((f) => (
              <button key={f.id} className="chip-filter" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="flavor-grid" ref={grid}>
        {products.map((p) => {
          const f = FLAVOR_BY_ID[p.flavorId];
          const v = p.variants.find((x) => x.id === p.defaultVariantId)!;
          return (
            <article
              key={p.id}
              className="flavor-card"
              style={{
                ['--card-bg' as string]: f.theme.bg,
                ['--card-bg2' as string]: f.theme.bg2,
                ['--card-text' as string]: f.theme.text,
              }}
            >
              <h3>{f.flavorName}</h3>
              <button
                className="bag"
                onClick={() => openQuickView(p.id)}
                aria-label={`View ${p.name}`}
                style={{ background: 'none', border: 0, cursor: 'pointer', padding: 0, color: 'inherit' }}
              >
                <img
                  src={f.images.front}
                  alt={`${p.name} ${f.flavorName} potato chips packet`}
                  loading="lazy"
                  decoding="async"
                />
              </button>
              <div className="meta">
                <span>
                  {p.name}
                  <br />
                  <span style={{ opacity: 0.75, fontWeight: 700 }}>
                    {v.size} · {formatMoney(v.price)}
                  </span>
                </span>
                <span className="actions">
                  <button className="secondary" onClick={() => openQuickView(p.id)} aria-label={`Quick view ${p.name}`}>
                    <Eye size={15} />
                  </button>
                  <button onClick={() => addToBasket(p.id)} aria-label={`Add ${p.name} ${v.size} to basket`}>
                    <Plus size={16} />
                  </button>
                </span>
              </div>
            </article>
          );
        })}
      </div>
      <p className="note" style={{ marginTop: 14 }}>
        Prices and sizes are editable demonstration data. Packaging is illustrative.
      </p>
      {FLAVORS.length === 0 && <p>No flavors configured.</p>}
    </section>
  );
};
