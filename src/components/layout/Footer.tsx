import { ArrowUp } from 'lucide-react';
import { BRAND } from '../../config/brand.ts';
import { FLAVORS } from '../../data/flavors.ts';
import { useUiStore } from '../../stores/uiStore.ts';

export const Footer = () => {
  const openQuickView = useUiStore((s) => s.openQuickView);
  const year = new Date().getFullYear();
  return (
    <footer className="footer" data-nav-tone="dark" data-nav="story">
      <p className="footer-word" aria-hidden>
        Potatopia
      </p>
      <div className="footer-grid">
        <div>
          <img src={BRAND.logo.full} alt="Potatopia" width={180} style={{ height: 'auto' }} loading="lazy" />
          <p
            style={{
              fontFamily: 'var(--font-display)',
              textTransform: 'uppercase',
              fontSize: 22,
              margin: '12px 0 6px',
            }}
          >
            {BRAND.slogan}
          </p>
          <p className="note">{BRAND.tagline}</p>
        </div>
        <div>
          <h4>Flavors</h4>
          <ul>
            {FLAVORS.slice(0, 5).map((f) => (
              <li key={f.id}>
                <button className="linklike" onClick={() => openQuickView(f.id)}>
                  {f.productName}
                </button>
              </li>
            ))}
            <li>
              <a href="#flavors">All flavors</a>
            </li>
          </ul>
        </div>
        <div>
          <h4>Shop</h4>
          <ul>
            <li>
              <a href="#build">Build your 3-pack</a>
            </li>
            <li>
              <a href="#pick">Pick your crunch</a>
            </li>
            <li>
              <a href="#faq">How to order</a>
            </li>
            <li>
              <a href="#faq">Delivery information</a>
            </li>
            <li>
              <a href="#faq">FAQs</a>
            </li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            <li>
              {BRAND.contactEmail ? (
                <a href={`mailto:${BRAND.contactEmail}`}>{BRAND.contactEmail}</a>
              ) : (
                <span className="note">Contact details coming soon</span>
              )}
            </li>
            {BRAND.social.map((s) =>
              s.href ? (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer">
                    {s.label}
                  </a>
                </li>
              ) : (
                <li key={s.label} className="note">
                  {s.label} (link to be added)
                </li>
              ),
            )}
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span>
          © {year} Potatopia. All rights reserved. Product names, prices and packaging shown are demonstration content.
        </span>
        <span style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
          <span>Privacy policy (coming soon)</span>
          <span>Terms &amp; conditions (coming soon)</span>
          <a href="#home" style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}>
            Back to top <ArrowUp size={14} />
          </a>
        </span>
      </div>
    </footer>
  );
};
