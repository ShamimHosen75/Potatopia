import { useEffect, useState } from 'react';

/** Preloads images and reports real progress (0..1). Failed images count as settled. */
export const useImagePreload = (urls: string[]) => {
  const [loaded, setLoaded] = useState(0);
  useEffect(() => {
    let n = 0;
    let alive = true;
    urls.forEach((u) => {
      const img = new Image();
      const done = () => alive && setLoaded(++n);
      img.onload = done;
      img.onerror = done;
      img.src = u;
    });
    return () => {
      alive = false;
    };
  }, [urls]);
  return urls.length ? loaded / urls.length : 1;
};
