import { useEffect, useMemo, useState } from 'react';
import { BRAND } from '../../config/brand.ts';
import { FLAVORS } from '../../data/flavors.ts';
import { CHIP_SPRITES } from '../../data/ingredients.ts';
import { useImagePreload } from '../../hooks/useImagePreload.ts';

/** Shows real loading progress for the hero carousel assets, then fades out. No artificial delay. */
export const Preloader = ({ onDone }: { onDone: () => void }) => {
  const urls = useMemo(() => [BRAND.logo.full, ...FLAVORS.map((f) => f.images.front)], []);
  const progress = useImagePreload(urls);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (progress >= 1 && !done) {
      setDone(true);
      onDone();
    }
  }, [progress, done, onDone]);

  return (
    <div className={`preloader${done ? ' done' : ''}`} aria-hidden={done} role="status" aria-live="polite">
      {CHIP_SPRITES.map((src, i) => (
        <img
          key={src}
          src={src}
          alt=""
          className="preloader-chip"
          style={{ left: `${[12, 78, 20, 70][i]}%`, top: `${[18, 22, 72, 70][i]}%`, animationDelay: `${i * 0.4}s` }}
        />
      ))}
      <div className="preloader-inner">
        <img className="preloader-logo" src={BRAND.logo.full} alt="Potatopia" />
        <p className="label">A whole world of crunch is loading.</p>
        <div className="preloader-bar" aria-label={`Loading ${Math.round(progress * 100)}%`}>
          <span style={{ width: `${Math.round(progress * 100)}%` }} />
        </div>
      </div>
    </div>
  );
};
