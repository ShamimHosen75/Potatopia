import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import { FLAVORS } from '../data/flavors.ts';
import { useFlavorStore } from '../stores/flavorStore.ts';
import { useUiStore } from '../stores/uiStore.ts';
import { computeLayout, ringOffset, slotTransform, type HeroLayout } from '../animations/heroCarousel.ts';
import { applyFlavorTheme } from '../config/themes.ts';
import { useReducedMotion } from '../hooks/useMedia.ts';
import { track } from '../services/analytics.ts';

const N = FLAVORS.length;
const AUTOPLAY_MS = 4800;
const pad = (n: number) => String(n).padStart(2, '0');

export const Hero = ({ ready }: { ready: boolean }) => {
  const active = useFlavorStore((s) => s.active);
  const setActive = useFlavorStore((s) => s.setActive);
  const next = useFlavorStore((s) => s.next);
  const prev = useFlavorStore((s) => s.prev);
  const openQuickView = useUiStore((s) => s.openQuickView);
  const reduced = useReducedMotion();

  const sectionRef = useRef<HTMLElement>(null);
  const bagRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const lastD = useRef<number[]>(FLAVORS.map((_, i) => ringOffset(i, 0, N)));
  const titleRef = useRef<HTMLHeadingElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [layout, setLayout] = useState<HeroLayout>(() => computeLayout(window.innerWidth, window.innerHeight));
  const [shown, setShown] = useState(active);
  const [autoplay, setAutoplay] = useState(!reduced);
  const [paused, setPaused] = useState(false);
  const firstRun = useRef(true);

  // Resize → recompute geometry.
  useEffect(() => {
    const on = () => setLayout(computeLayout(window.innerWidth, window.innerHeight));
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);

  useEffect(() => {
    if (reduced) setAutoplay(false);
  }, [reduced]);

  // Theme engine: one hero drives the global flavor variables.
  useEffect(() => {
    const f = FLAVORS[active];
    applyFlavorTheme(f);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', f.theme.bg);
  }, [active]);

  // Packet choreography.
  useLayoutEffect(() => {
    const instant = firstRun.current || reduced;
    FLAVORS.forEach((_, i) => {
      const el = bagRefs.current[i];
      if (!el) return;
      const d = ringOffset(i, active, N);
      const prevD = lastD.current[i];
      const t = slotTransform(d, layout);
      const vars = {
        x: t.x,
        y: t.y,
        scale: t.scale,
        rotation: t.rotate,
        rotationY: t.rotateY,
        opacity: t.opacity,
        zIndex: t.zIndex,
        filter: `brightness(${t.brightness})`,
      };
      gsap.killTweensOf(el);
      if (instant) {
        gsap.set(el, vars);
      } else if (Math.abs(d - prevD) > N / 2) {
        // Wrapped around the ring: enter from beyond the outer edge instead of flying across.
        const from = slotTransform(d + Math.sign(d || 1) * 1.2, layout);
        gsap.fromTo(
          el,
          { x: from.x, y: from.y, scale: from.scale * 0.9, rotation: from.rotate, opacity: 0, zIndex: t.zIndex },
          { ...vars, duration: 0.9, ease: 'power3.out' },
        );
      } else {
        gsap.to(el, { ...vars, duration: 0.95, ease: 'power3.inOut', zIndex: t.zIndex });
        gsap.set(el, { zIndex: t.zIndex });
      }
      lastD.current[i] = d;
    });
    firstRun.current = false;
  }, [active, layout, reduced]);

  // Title + ring transition.
  const shownRef = useRef(active);
  useEffect(() => {
    if (shownRef.current === active) return;
    shownRef.current = active;
    const el = titleRef.current;
    if (!el || reduced) {
      setShown(active);
      return;
    }
    const tl = gsap.timeline();
    tl.to(el, { yPercent: -35, opacity: 0, filter: 'blur(8px)', duration: 0.32, ease: 'power2.in' })
      .add(() => setShown(active))
      .fromTo(
        el,
        { yPercent: 60, opacity: 0, filter: 'blur(8px)' },
        { yPercent: 0, opacity: 1, filter: 'blur(0px)', duration: 0.6, ease: 'power3.out' },
      );
    if (ringRef.current)
      gsap.fromTo(
        ringRef.current.children,
        { scale: 0.94 },
        { scale: 1, duration: 1.1, ease: 'elastic.out(1, 0.6)', stagger: 0.05 },
      );
    return () => {
      tl.kill();
    };
  }, [active, reduced]);

  // Autoplay (pauses on hover/focus/interaction, when hidden, and with reduced motion).
  useEffect(() => {
    if (!autoplay || paused || !ready) return;
    const id = window.setInterval(() => {
      const r = sectionRef.current?.getBoundingClientRect();
      if (r && r.bottom > 0 && r.top < window.innerHeight && !document.hidden) useFlavorStore.getState().next();
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [autoplay, paused, ready]);

  const interact = useCallback((fn: () => void, how: string) => {
    setAutoplay(false);
    fn();
    track('hero_interaction', { how });
    track('select_flavor', { flavor: FLAVORS[useFlavorStore.getState().active].id });
  }, []);

  // Swipe / drag.
  const drag = useRef<{ x: number; y: number; id: number } | null>(null);
  const onPointerDown = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const s = drag.current;
    drag.current = null;
    if (!s) return;
    const dx = e.clientX - s.x;
    const dy = e.clientY - s.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      interact(dx < 0 ? next : prev, 'swipe');
      suppressClick.current = true;
      setTimeout(() => (suppressClick.current = false), 50);
    }
  };
  const suppressClick = useRef(false);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      interact(next, 'keyboard');
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      interact(prev, 'keyboard');
    }
  };

  const f = FLAVORS[shown];
  const titleSize =
    layout.bagWidth < 200 && window.innerWidth < 768
      ? 'clamp(40px, 12vw, 64px)'
      : `clamp(44px, ${Math.round(layout.bagWidth * 0.27)}px, 7.5vw)`;

  return (
    <section
      id="home"
      ref={sectionRef}
      className="hero"
      data-nav-tone="flavor"
      data-nav="home"
      aria-roledescription="carousel"
      aria-label="Potatopia flavors"
      style={{ ['--bag-w' as string]: `${layout.bagWidth}px`, ['--title-size' as string]: titleSize }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="hero-rings" ref={ringRef} aria-hidden>
        <div className="hero-ring r1" />
        <div className="hero-ring r2" />
        <div className="hero-ring r3" />
        <div className="hero-ring r4" />
      </div>

      <p className="hero-meta tl label">01 — Find your flavor</p>
      <p className="hero-meta tr label">Good vibes. Great crunch.</p>
      <p className="hero-meta ml label" style={{ opacity: 0.7, lineHeight: 1.6 }}>
        A whole world of crunch in every bag
      </p>

      <div className="hero-shadow" aria-hidden />
      <div
        className="hero-stage"
        tabIndex={0}
        role="group"
        aria-label="Flavor packets. Use left and right arrow keys to switch."
        onKeyDown={onKey}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (drag.current = null)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        {FLAVORS.map((fl, i) => (
          <button
            key={fl.id}
            ref={(el) => (bagRefs.current[i] = el)}
            className="hero-bag"
            tabIndex={-1}
            aria-label={i === active ? `${fl.productName}, view product` : `Show ${fl.productName}`}
            aria-hidden={Math.abs(ringOffset(i, active, N)) > layout.visibleRange}
            onClick={() => {
              if (suppressClick.current) return;
              if (i === active) openQuickView(fl.id);
              else interact(() => setActive(i), 'click');
            }}
          >
            <img src={fl.images.front} alt="" draggable={false} decoding="async" />
          </button>
        ))}
      </div>

      <div className="hero-info">
        <p className="eyebrow" aria-live="polite">
          {f.productName}
        </p>
        <div className="hero-title-wrap">
          <h1 className="hero-title" ref={titleRef}>
            {f.flavorName}
          </h1>
        </div>
        <p className="hero-tagline">{f.tagline}</p>
        <div className="hero-controls">
          <button className="icon-btn" onClick={() => interact(prev, 'arrow')} aria-label="Previous flavor">
            <ArrowLeft size={16} />
          </button>
          <button
            className="icon-btn shop"
            onClick={() => openQuickView(FLAVORS[active].id)}
            aria-label={`Shop ${FLAVORS[active].productName}`}
          >
            <ArrowUpRight size={18} />
          </button>
          <button className="icon-btn" onClick={() => interact(next, 'arrow')} aria-label="Next flavor">
            <ArrowRight size={16} />
          </button>
        </div>
      </div>

      <div className="hero-meta bl" style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
        <a
          href="#crunch"
          className="label"
          style={{ color: 'inherit', textDecoration: 'none', display: 'flex', gap: 6, alignItems: 'center' }}
        >
          Scroll to explore <ArrowDown size={12} />
        </a>
      </div>
      <div className="hero-meta" style={{ bottom: 24, left: '50%', transform: 'translateX(-50%)' }}>
        <div className="hero-dots" role="tablist" aria-label="Choose flavor">
          {FLAVORS.map((fl, i) => (
            <button
              key={fl.id}
              role="tab"
              aria-selected={i === active}
              aria-current={i === active ? 'true' : undefined}
              aria-label={`${pad(i + 1)} ${fl.productName}`}
              onClick={() => interact(() => setActive(i), 'dot')}
            />
          ))}
        </div>
      </div>
      <div className="hero-meta br" style={{ display: 'grid', justifyItems: 'end', gap: 2 }}>
        <span className="hero-index" aria-hidden>
          {pad(active + 1)}
        </span>
        <button className="autoplay-btn label" onClick={() => setAutoplay((a) => !a)} aria-pressed={autoplay}>
          {autoplay ? <Pause size={12} /> : <Play size={12} />} Autoplay
        </button>
      </div>
    </section>
  );
};
