import { FLAVOR_BY_ID } from '../../data/flavors.ts';
import { getProduct } from '../../data/products.ts';
import type { BasketLine } from '../../types/index.ts';

export const LineThumb = ({ line }: { line: BasketLine }) => {
  if (line.kind === 'product') {
    const p = getProduct(line.productId)!;
    const f = FLAVOR_BY_ID[p.flavorId];
    return (
      <div className="thumb" style={{ background: f.theme.bg }}>
        <img src={f.images.thumb} alt="" />
      </div>
    );
  }
  return (
    <div className="thumb bundle" style={{ background: '#181512' }}>
      {line.slots.map((s, i) => {
        const f = FLAVOR_BY_ID[getProduct(s.productId)!.flavorId];
        return (
          <img
            key={i}
            src={f.images.thumb}
            alt=""
            style={{ left: 4 + i * 14, top: 12 + (i % 2) * 6, transform: `rotate(${(i - 1) * 8}deg)` }}
          />
        );
      })}
    </div>
  );
};
