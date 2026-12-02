import { useEffect } from 'react';
import { PRODUCTS } from '../data/products.ts';
import { FLAVOR_BY_ID } from '../data/flavors.ts';

/**
 * Injects Product structured data. Offers/prices are intentionally omitted while
 * prices are demonstration data; add them once commercial prices are approved.
 */
export const useProductStructuredData = () => {
  useEffect(() => {
    const el = document.createElement('script');
    el.type = 'application/ld+json';
    el.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      itemListElement: PRODUCTS.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'Product',
          name: `Potatopia ${p.name}`,
          description: p.description,
          brand: { '@type': 'Brand', name: 'Potatopia' },
          category: 'Potato chips',
          image: `https://potatopia-store.vercel.app${FLAVOR_BY_ID[p.flavorId].images.front}`,
        },
      })),
    });
    document.head.appendChild(el);
    return () => el.remove();
  }, []);
};
