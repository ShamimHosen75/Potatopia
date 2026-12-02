/**
 * Hero carousel geometry. Derived from frame measurements of the reference
 * recording (1128×640): active packet ≈15.5% of viewport width, neighbours step
 * outward on a shallow arc with decreasing scale and increasing outward tilt.
 * See docs/HERO_CAROUSEL_SPEC.md.
 */
export interface SlotTransform {
  x: number;
  y: number;
  scale: number;
  rotate: number;
  rotateY: number;
  zIndex: number;
  opacity: number;
  brightness: number;
}

export interface HeroLayout {
  /** Width in px of the active packet. */
  bagWidth: number;
  /** Horizontal offsets (px) for |d| = 1..4. */
  xSteps: number[];
  /** Vertical drop (px) for |d| = 1..4. */
  ySteps: number[];
  scales: number[];
  rotations: number[];
  visibleRange: number;
}

export const computeLayout = (vw: number, vh: number): HeroLayout => {
  if (vw < 768) {
    const bagWidth = Math.min(vw * 0.5, vh * 0.3);
    return {
      bagWidth,
      xSteps: [0, bagWidth * 0.86, bagWidth * 1.5, bagWidth * 2.0, bagWidth * 2.4],
      ySteps: [0, bagWidth * 0.08, bagWidth * 0.16, bagWidth * 0.22, bagWidth * 0.26],
      scales: [1, 0.74, 0.6, 0.5, 0.42],
      rotations: [0, 6, 11, 15, 18],
      visibleRange: 2,
    };
  }
  // Fit height: the packet + title must fit in the viewport.
  const bagWidth = Math.min(vw * 0.155, vh * 0.385 * (600 / 880) * 1.45);
  const unit = bagWidth / 175; // reference packet width at 1128px
  return {
    bagWidth,
    xSteps: [0, 156, 272, 372, 456].map((v) => v * unit),
    ySteps: [0, 14, 26, 38, 48].map((v) => v * unit),
    scales: [1, 0.86, 0.72, 0.6, 0.5],
    rotations: [0, 5, 9, 13, 17],
    visibleRange: 4,
  };
};

/** Shortest signed circular distance from `active` to `i` in a ring of `n`. */
export const ringOffset = (i: number, active: number, n: number): number => {
  let d = (((i - active) % n) + n) % n;
  if (d > n / 2) d -= n;
  return d;
};

export const slotTransform = (d: number, L: HeroLayout): SlotTransform => {
  const a = Math.min(Math.abs(d), 4);
  const s = Math.sign(d);
  const lerp = (arr: number[]) => {
    const i = Math.floor(a);
    const f = a - i;
    return arr[i] + ((arr[Math.min(i + 1, 4)] ?? arr[i]) - arr[i]) * f;
  };
  const hidden = Math.abs(d) > L.visibleRange + 0.01;
  return {
    x: s * lerp(L.xSteps),
    y: lerp(L.ySteps),
    scale: lerp(L.scales),
    rotate: s * lerp(L.rotations),
    rotateY: -s * Math.min(a, 3) * 7,
    zIndex: 20 - Math.round(a * 2),
    opacity: hidden ? 0 : 1,
    brightness: 1 - Math.min(a, 4) * 0.035,
  };
};
