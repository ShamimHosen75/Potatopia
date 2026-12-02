import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { createChipGeometry, getChipTexture } from './geometry.ts';

interface Props {
  count: number;
  /** Shared mutable scroll progress 0..1 (accelerates and spreads chips). */
  progress?: { current: number };
  radius?: [number, number];
  seed?: number;
  scale?: number;
}

const rand = (seed: number) => {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) / 2147483647);
};

/** Instanced floating chips: one draw call, deterministic layout. */
export const FloatingChips = ({ count, progress, radius = [1.4, 3.4], seed = 11, scale = 0.16 }: Props) => {
  const ref = useRef<THREE.InstancedMesh>(null);
  const geo = useMemo(() => createChipGeometry(3), []);
  const data = useMemo(() => {
    const r = rand(seed);
    return Array.from({ length: count }, () => ({
      angle: r() * Math.PI * 2,
      dist: radius[0] + r() * (radius[1] - radius[0]),
      y: (r() - 0.5) * 3.2,
      z: -1.5 - r() * 2.5 + (r() > 0.6 ? 2.6 : 0),
      spin: new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).multiplyScalar(1.4),
      s: scale * (0.7 + r() * 0.7),
      phase: r() * 10,
    }));
  }, [count, radius, seed, scale]);
  const m = useMemo(() => new THREE.Object3D(), []);

  useFrame(({ clock }) => {
    const mesh = ref.current;
    if (!mesh) return;
    const t = clock.elapsedTime;
    const p = progress?.current ?? 0;
    data.forEach((d, i) => {
      const spread = 1 + p * 0.5;
      m.position.set(
        Math.cos(d.angle + t * 0.05) * d.dist * spread,
        d.y + Math.sin(t * 0.6 + d.phase) * 0.12 - p * 1.2 * ((i % 3) - 1),
        d.z,
      );
      m.rotation.set(d.spin.x * t + d.phase, d.spin.y * t, d.spin.z * t * 0.5 + p * 3);
      m.scale.setScalar(d.s);
      m.updateMatrix();
      mesh.setMatrixAt(i, m.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[geo, undefined, count]} frustumCulled={false}>
      <meshStandardMaterial map={getChipTexture()} roughness={0.55} side={THREE.DoubleSide} />
    </instancedMesh>
  );
};
