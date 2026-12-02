import { useEffect, useState } from 'react';
import { Menu, Search, ShoppingBasket, X } from 'lucide-react';
import { BRAND } from '../../config/brand.ts';
import { useBasketStore } from '../../stores/basketStore.ts';
import { useUiStore } from '../../stores/uiStore.ts';
import { itemCount } from '../../utils/pricing.ts';

const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'crunch', label: 'The Crunch' },
  { id: 'flavors', label: 'Flavors' },
  { id: 'build', label: 'Build a Pack' },
  { id: 'story', label: 'Our Story' },
] as const;

/** Watches sections with data-nav-tone / data-nav to drive header colour and active link. */
const useSectionSpy = () => {
  const [tone, setTone] = useState('flavor');
  const [active, setActive] = useState('home');
  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>('[data-nav-tone]')];
    const onScroll = () => {
      const probe = 36;
      for (const el of els) {
        const r = el.getBoundingClientRect();
        if (r.top <= probe && r.bottom > probe) {
          setTone(el.dataset.navTone ?? 'light');
          if (el.dataset.nav) setActive(el.dataset.nav);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return { tone, active };
};

export const Header = () => {
  const { tone, active } = useSectionSpy();
  const count = useBasketStore((s) => itemCount(s.lines));
  const openBasket = useUiStore((s) => s.openBasket);
  const setSearch = useUiStore((s) => s.setSearch);
  const [menu, setMenu] = useState(false);
  const [bump, setBump] = useState(false);

  useEffect(() => {
    if (!count) return;
    setBump(true);
    const t = setTimeout(() => setBump(false), 450);
    return () => clearTimeout(t);
  }, [count]);

  return (
    <>
      <header className="site-header" data-tone={tone}>
        <a href="#home" className="brand-link" aria-label="Potatopia home">
          <img className="mark" src={BRAND.logo.mark} alt="" width={36} height={36} />
          <img className="word" src={BRAND.logo.wordmark} alt="Potatopia" height={30} />
        </a>
        <nav className="main-nav" aria-label="Main">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} aria-current={active === n.id ? 'true' : undefined}>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <button className="icon-btn" onClick={() => setSearch(true)} aria-label="Search products">
            <Search size={18} />
          </button>
          <button className="icon-btn basket-btn" onClick={openBasket} aria-label={`Open basket, ${count} items`}>
            <ShoppingBasket size={18} />
            {count > 0 && <span className={`basket-count${bump ? ' bump' : ''}`}>{count}</span>}
          </button>
          <a href="#build" className="btn btn-red btn-sm header-cta">
            Build Your Pack
          </a>
          <button
            className="icon-btn menu-btn"
            onClick={() => setMenu(true)}
            aria-label="Open menu"
            aria-expanded={menu}
          >
            <Menu size={18} />
          </button>
        </div>
      </header>
      {menu && (
        <div className="mobile-nav" role="dialog" aria-modal="true" aria-label="Menu">
          <button className="icon-btn modal-close" onClick={() => setMenu(false)} aria-label="Close menu">
            <X size={18} />
          </button>
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={() => setMenu(false)}>
              {n.label}
            </a>
          ))}
          <a
            href="#build"
            className="btn btn-red"
            style={{ marginTop: 24, fontFamily: 'var(--font-body)', fontSize: 16 }}
            onClick={() => setMenu(false)}
          >
            Build Your Pack
          </a>
        </div>
      )}
    </>
  );
};
