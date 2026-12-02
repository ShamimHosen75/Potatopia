import { useMemo, useRef, useState } from 'react';
import { PRODUCTS } from '../../data/products.ts';
import { FLAVOR_BY_ID } from '../../data/flavors.ts';
import { useUiStore } from '../../stores/uiStore.ts';
import { useModal } from '../../hooks/useModal.ts';
import { formatMoney } from '../../utils/money.ts';

export const SearchDialog = () => {
  const open = useUiStore((s) => s.searchOpen);
  const setSearch = useUiStore((s) => s.setSearch);
  const openQuickView = useUiStore((s) => s.openQuickView);
  const [q, setQ] = useState('');
  const ref = useRef<HTMLDivElement>(null);
  useModal(ref, open, () => setSearch(false));
  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const f = FLAVOR_BY_ID[p.flavorId];
      return !term || `${p.name} ${f.flavorName} ${f.ingredientMotifs}`.toLowerCase().includes(term);
    });
  }, [q]);
  if (!open) return null;
  return (
    <>
      <div className="overlay" onClick={() => setSearch(false)} />
      <div className="search-box" ref={ref} role="dialog" aria-modal="true" aria-label="Search products">
        <label htmlFor="search-input" className="sr-only">
          Search flavors
        </label>
        <input
          id="search-input"
          data-autofocus
          placeholder="Search flavors, e.g. cheese, chilli, BBQ"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          autoComplete="off"
        />
        <ul className="search-results" aria-live="polite">
          {results.map((p) => {
            const f = FLAVOR_BY_ID[p.flavorId];
            const v = p.variants.find((x) => x.id === p.defaultVariantId)!;
            return (
              <li key={p.id}>
                <button onClick={() => openQuickView(p.id)}>
                  <img src={f.images.thumb} alt="" />
                  <span style={{ flex: 1 }}>
                    <strong>{p.name}</strong>
                    <br />
                    <span className="note">{f.flavorName}</span>
                  </span>
                  <span style={{ fontWeight: 800 }}>from {formatMoney(p.variants[0].price)}</span>
                  <span className="sr-only">{v.size}</span>
                </button>
              </li>
            );
          })}
          {!results.length && (
            <li className="note" style={{ padding: 12 }}>
              No flavors match “{q}”.
            </li>
          )}
        </ul>
      </div>
    </>
  );
};
