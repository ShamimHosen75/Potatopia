let cached: boolean | null = null;

/** Detects WebGL support once. `?nowebgl` in the URL forces the fallback (useful for testing). */
export const hasWebGL = (): boolean => {
  if (cached !== null) return cached;
  try {
    if (new URLSearchParams(window.location.search).has('nowebgl')) return (cached = false);
    const c = document.createElement('canvas');
    cached = !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch {
    cached = false;
  }
  return cached;
};

export const useWebGL = () => hasWebGL();
