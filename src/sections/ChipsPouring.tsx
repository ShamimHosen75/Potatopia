import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RotateCcw } from 'lucide-react';
import { useActiveFlavor } from '../stores/flavorStore.ts';
import { useWebGL } from '../hooks/useWebGL.ts';
import { useInView } from '../hooks/useInView.ts';
import { useIsMobile, useReducedMotion } from '../hooks/useMedia.ts';
import { SceneErrorBoundary } from '../components/three/SceneErrorBoundary.tsx';
import type { PourProgress } from '../scenes/PouringScene.tsx';

gsap.registerPlugin(ScrollTrigger);
const PouringScene = lazy(() => import('../scenes/PouringScene.tsx'));

const STAGES = ['Reveal', 'Position', 'Pour', 'Fill', 'Serve'];

export const ChipsPouring = () => {
  const flavor = useActiveFlavor();
  const webgl = useWebGL();
  const mobile = useIsMobile();
  const reduced = useReducedMotion();
  const outer = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const inView = useInView(pin, '100px 0px');
  const progress = useRef<PourProgress>({ current: reduced ? 1 : 0 }).current;
  const scrollP = useRef(0);
  const replay = useRef<gsap.core.Tween | null>(null);
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const st = ScrollTrigger.create({
      trigger: outer.current,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        scrollP.current = self.progress;
        if (replay.current?.isActive()) return;
        gsap.to(progress, { current: reduced ? 1 : self.progress, duration: 0.5, ease: 'power2.out', overwrite: true });
        setStage(Math.min(4, Math.floor(self.progress * 5)));
      },
    });
    return () => st.kill();
  }, [progress, reduced]);

  const onReplay = () => {
    replay.current?.kill();
    replay.current = gsap.fromTo(
      progress,
      { current: 0 },
      {
        current: 1,
        duration: 5.5,
        ease: 'none',
        onUpdate: () => setStage(Math.min(4, Math.floor(progress.current * 5))),
      },
    );
  };

  const fallback = (
    <div className="pour-fallback" aria-hidden>
      <div style={{ position: 'relative', width: 'min(520px, 80vw)' }}>
        <img
          src={flavor.images.front}
          alt=""
          style={{
            position: 'absolute',
            width: '34%',
            right: '-6%',
            bottom: '18%',
            transform: 'rotate(-118deg)',
            filter: 'drop-shadow(0 20px 20px rgba(0,0,0,.3))',
          }}
        />
        <img src="/images/fallbacks/bowl.svg" alt="" className="bowl" style={{ width: '100%' }} />
      </div>
    </div>
  );

  return (
    <section
      id="story"
      ref={outer}
      className="pour"
      data-nav-tone="light"
      data-nav="story"
      style={{ height: mobile ? '240vh' : '300vh' }}
      aria-labelledby="pour-title"
    >
      <div ref={pin} className="pour-pin" style={{ position: 'sticky', top: 0 }}>
        {webgl ? (
          <SceneErrorBoundary fallback={fallback}>
            <Suspense fallback={fallback}>
              <PouringScene flavor={flavor} progress={progress} active={inView} mobile={mobile} />
            </Suspense>
          </SceneErrorBoundary>
        ) : (
          fallback
        )}
        <div className="pour-copy">
          <p className="eyebrow">05 — A little more · A lot of crunch</p>
          <h2 id="pour-title">
            Good times.
            <br />
            <span className="outline-text">By the bowlful.</span>
          </h2>
          <p style={{ fontSize: 14, lineHeight: 1.5, maxWidth: 320, opacity: 0.8 }}>
            Tip it, pour it, share it. Keep scrolling and let the crunch begin.
          </p>
        </div>
        <div className="pour-foot">
          <button className="btn btn-dark btn-sm" onClick={onReplay}>
            <RotateCcw size={14} /> Replay animation
          </button>
          <span className="label" aria-live="polite">
            Stage {String(stage + 1).padStart(2, '0')} / 05 · {STAGES[stage]}
          </span>
        </div>
      </div>
    </section>
  );
};
