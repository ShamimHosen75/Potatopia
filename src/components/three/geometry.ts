import * as THREE from 'three';

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export const BAG_W = 1;
export const BAG_H = 880 / 600;

/**
 * Inflated pillow-pouch face. UVs map 1:1 to the 600×880 packaging texture, whose
 * transparent corners are removed with alphaTest. The back face is the same
 * geometry rotated 180° around Y, so one shared geometry serves both faces.
 */
export const createBagFaceGeometry = (depth = 0.17, segX = 48, segY = 70): THREE.BufferGeometry => {
  const g = new THREE.PlaneGeometry(BAG_W, BAG_H, segX, segY);
  const pos = g.attributes.position as THREE.BufferAttribute;
  const uv = g.attributes.uv as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const u = uv.getX(i);
    const v = uv.getY(i);
    const su = Math.min(1, Math.max(0, (u - 0.03) / 0.94));
    const px = Math.pow(Math.sin(Math.PI * su), 0.55);
    const py = smooth(0.06, 0.24, v) * smooth(0.94, 0.78, v);
    const puff = px * py;
    const crinkle = 0.006 * Math.sin(u * 19 + v * 4) * Math.sin(v * 27 + u * 3) + 0.004 * Math.sin(u * 41 - v * 33);
    const x = pos.getX(i) * (1 - 0.055 * puff);
    const y = pos.getY(i) * (1 - 0.02 * puff);
    pos.setXYZ(i, x, y, depth * puff + crinkle * puff + 0.0015);
  }
  g.computeVertexNormals();
  return g;
};

/** Thin curved potato chip with an irregular rim (shared by all instanced chips). */
export const createChipGeometry = (seed = 1, rings = 6, segments = 30): THREE.BufferGeometry => {
  const verts: number[] = [];
  const uvs: number[] = [];
  const idx: number[] = [];
  let s = seed * 9301 + 49297;
  const rand = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  const rim = Array.from({ length: segments }, () => 0.86 + rand() * 0.22);
  verts.push(0, 0, 0);
  uvs.push(0.5, 0.5);
  for (let r = 1; r <= rings; r++) {
    for (let k = 0; k < segments; k++) {
      const a = (k / segments) * Math.PI * 2;
      const t = r / rings;
      const rr = t * (1 + (rim[k] - 1) * t);
      const x = Math.cos(a) * rr * 1.1;
      const y = Math.sin(a) * rr * 0.86;
      const z = 0.2 * (x * x - y * y * 0.9) + 0.03 * Math.sin(a * 3 + seed) * t;
      verts.push(x, y, z);
      uvs.push(0.5 + Math.cos(a) * t * 0.5, 0.5 + Math.sin(a) * t * 0.5);
    }
  }
  for (let k = 0; k < segments; k++) idx.push(0, 1 + k, 1 + ((k + 1) % segments));
  for (let r = 1; r < rings; r++) {
    const a0 = 1 + (r - 1) * segments;
    const a1 = 1 + r * segments;
    for (let k = 0; k < segments; k++) {
      const k1 = (k + 1) % segments;
      idx.push(a0 + k, a1 + k, a1 + k1, a0 + k, a1 + k1, a0 + k1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
};

let chipTexture: THREE.CanvasTexture | null = null;
/** Procedural golden chip surface with seasoning specks (cached). */
export const getChipTexture = (): THREE.CanvasTexture => {
  if (chipTexture) return chipTexture;
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(118, 110, 10, 128, 128, 128);
  g.addColorStop(0, '#ffe39a');
  g.addColorStop(0.6, '#f3b843');
  g.addColorStop(1, '#c8791e');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  let s = 7;
  const rand = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 160; i++) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(150,70,20,0.55)' : 'rgba(255,245,200,0.5)';
    ctx.beginPath();
    ctx.arc(rand() * 256, rand() * 256, 0.8 + rand() * 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
  chipTexture = new THREE.CanvasTexture(c);
  chipTexture.colorSpace = THREE.SRGBColorSpace;
  return chipTexture;
};

/** Glass bowl as a closed lathe profile (outer wall, rounded rim, inner wall). */
export const createBowlGeometry = (radius = 1.5, height = 1.05, wall = 0.05): THREE.LatheGeometry => {
  const pts: THREE.Vector2[] = [];
  const outer = (t: number) =>
    new THREE.Vector2(
      0.55 + (radius - 0.55) * Math.sin((t * Math.PI) / 2),
      height * (1 - Math.cos((t * Math.PI) / 2)) * 0.98,
    );
  pts.push(new THREE.Vector2(0.001, 0));
  pts.push(new THREE.Vector2(0.5, 0));
  for (let i = 0; i <= 24; i++) pts.push(outer(i / 24));
  pts.push(new THREE.Vector2(radius + 0.01, height));
  pts.push(new THREE.Vector2(radius - wall * 0.5, height + 0.012));
  for (let i = 24; i >= 0; i--) {
    const p = outer(i / 24);
    pts.push(new THREE.Vector2(Math.max(0.001, p.x - wall), Math.min(height, p.y + wall * 1.4)));
  }
  pts.push(new THREE.Vector2(0.001, wall * 1.4));
  return new THREE.LatheGeometry(pts, 96);
};

/** Inner radius of the bowl at height y (used to keep chips inside). */
export const bowlInnerRadius = (y: number, radius = 1.5, height = 1.05, wall = 0.05) => {
  const t = Math.acos(Math.min(1, Math.max(-1, 1 - y / (height * 0.98)))) / (Math.PI / 2);
  return 0.55 + (radius - 0.55) * Math.sin((Math.min(1, t) * Math.PI) / 2) - wall;
};
