import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Box } from 'lucide-react';
import { useActiveFlavor } from '../stores/flavorStore.ts';
import { useUiStore } from '../stores/uiStore.ts';
import { useWebGL } from '../hooks/useWebGL.ts';
import { useInView } from '../hooks/useInView.ts';
import { useIsMobile, useReducedMotion } from '../hooks/useMedia.ts';
import { SceneErrorBoundary } from '../components/three/SceneErrorBoundary.tsx';
import type { StoryProgress } from '../scenes/ProductStoryScene.tsx';

gsap.registerPlugin(ScrollTrigger);
const ProductStoryScene = lazy(() => import('../scenes/ProductStoryScene.tsx'));

/** Brand storytelling copy (not claims about real production processes). */
const CHAPTERS = [
  {
    eyebrow: 'The good stuff',
    title: ['Big crunch.', 'Begins small.'],
    body: 'Every bag starts with a simple idea: golden potatoes and a whole lot of fun.',
    side: ['01 / The bag', 'Sealed up and', 'ready to go.'],
  },
  {
    eyebrow: 'Slice it thin',
    title: ['Sliced for', 'the perfect bite.'],
    body: 'Thin, curved, golden. The shape that makes the crunch.',
    side: ['02 / The slice', 'Paper-thin.', 'Big crunch.'],
  },
  {
    eyebrow: 'Season it',
    title: ['A little spice.', 'A lot of character.'],
    body: 'Each flavour brings its own personality to the party.',
    side: ['03 / The flavour', 'Bold by', 'design.'],
  },
  {
    eyebrow: 'Open it up',
    title: ['Flavour that', 'comes alive.'],
    body: 'Rip it open, share it round. Good vibes, great crunch.',
    side: ['04 / The moment', 'Made for', 'sharing.'],
  },
];

export const ProductStory = () => {
  const flavor = useActiveFlavor();
  const webgl = useWebGL();
  const mobile = useIsMobile();
  const reduced = useReducedMotion();
  const openQuickView = useUiStore((s) => s.openQuickView);
  const outer = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const inView = useInView(pin, '100px 0px');
  const progress = useRef<StoryProgress>({ current: 0 }).current;
  const [chapter, setChapter] = useState(0);
  const chRefs = useRef<(HTMLDivElement | null)[]>([]);
  const sideRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'none' } });
      CHAPTERS.forEach((_, k) => {
        const els = [chRefs.current[k], sideRefs.current[k]];
        if (k === 0) tl.set(els, { opacity: 1, y: 0 }, 0);
        else tl.fromTo(els, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.25 }, k - 0.05);
        if (k < CHAPTERS.length - 1) tl.to(els, { opacity: 0, y: -50, duration: 0.25 }, k + 0.7);
      });
      tl.to({}, { duration: 0.3 }, CHAPTERS.length - 0.3);
      ScrollTrigger.create({
        trigger: outer.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: reduced ? true : 0.6,
        animation: tl,
        onUpdate: (self) => {
          progress.current = self.progress;
          setChapter(Math.min(CHAPTERS.length - 1, Math.floor(self.progress * CHAPTERS.length * 0.999)));
        },
      });
    }, outer);
    return () => ctx.revert();
  }, [progress, reduced]);

  const goTo = (k: number) => {
    const el = outer.current;
    if (!el) return;
    const top = el.offsetTop + ((el.offsetHeight - window.innerHeight) * (k + 0.35)) / CHAPTERS.length;
    window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' });
  };

  const fallback = (
    <img
      className="story-fallback"
      src={flavor.images.front}
      alt={`${flavor.productName} packet`}
      style={{ transform: `translate(-50%,-50%) rotate(${[-6, 4, -3, 8][chapter]}deg)` }}
    />
  );

  return (
    <section
      id="crunch"
      ref={outer}
      className="story"
      data-nav-tone="flavor"
      data-nav="crunch"
      style={{ height: mobile ? '360vh' : '420vh' }}
      aria-label="The crunch story"
    >
      <div ref={pin} className="story-pin" style={{ position: 'sticky', top: 0 }}>
        <div className="story-bigindex" aria-hidden>
          0{chapter + 1}
        </div>
        {webgl ? (
          <SceneErrorBoundary fallback={fallback}>
            <Suspense fallback={fallback}>
              <ProductStoryScene flavor={flavor} progress={progress} active={inView} mobile={mobile} />
            </Suspense>
          </SceneErrorBoundary>
        ) : (
          fallback
        )}
        <div className="story-copy">
          {CHAPTERS.map((c, k) => (
            <div key={k} className="story-chapter" ref={(el) => (chRefs.current[k] = el)} aria-hidden={chapter !== k}>
              <p className="eyebrow">{c.eyebrow}</p>
              <h2>
                {c.title[0]}
                <br />
                {c.title[1]}
              </h2>
              <p>{c.body}</p>
            </div>
          ))}
        </div>
        <div className="story-side" aria-hidden>
          {CHAPTERS.map((c, k) => (
            <div
              key={k}
              ref={(el) => (sideRefs.current[k] = el)}
              style={{ position: 'absolute', top: 0, transform: 'translateY(-50%)', opacity: 0 }}
            >
              <p className="label" style={{ margin: '0 0 8px', opacity: 0.7 }}>
                — {c.side[0]}
              </p>
              <p style={{ margin: 0, fontWeight: 700, fontSize: 13, lineHeight: 1.5 }}>
                {c.side[1]}
                <br />
                {c.side[2]}
              </p>
            </div>
          ))}
        </div>
        <nav className="story-nav" aria-label="Story chapters">
          {CHAPTERS.map((c, k) => (
            <button
              key={k}
              aria-current={chapter === k ? 'true' : undefined}
              aria-label={`Chapter ${k + 1}: ${c.title.join(' ')}`}
              onClick={() => goTo(k)}
            >
              <span>{k + 1}</span>
            </button>
          ))}
        </nav>
        <div className="story-foot">
          <span className="label">
            {flavor.productName} · {flavor.flavorName}
          </span>
          <button
            className="btn btn-sm"
            style={{ background: 'var(--flavor-text)', color: 'var(--flavor-bg)' }}
            onClick={() => openQuickView(flavor.id)}
          >
            <Box size={14} /> Inspect the packet in 3D
          </button>
        </div>
      </div>
    </section>
  );
};
