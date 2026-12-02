import { Suspense, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { Billboard, ContactShadows, useTexture } from '@react-three/drei';
import type { Flavor } from '../types/index.ts';
import { ChipBagModel } from '../components/three/ChipBagModel.tsx';
import { FloatingChips } from '../components/three/FloatingChips.tsx';
import { LightingRig } from '../components/three/LightingRig.tsx';
import { INGREDIENT_SPRITES } from '../data/ingredients.ts';

export interface StoryProgress {
  current: number;
}

const KEYS = [0, 0.22, 0.45, 0.7, 1];
const ROT_Y = [-0.35, Math.PI, Math.PI * 2 - 0.3, Math.PI * 2 + 1.25, Math.PI * 2 + 0.2];
const ROT_Z = [-0.14, 0.06, -0.1, 0.22, -0.12];
const POS_Y = [0, 0.05, 0, 0.1, 0.25];
const SCALE = [1, 1, 1, 0.96, 0.78];

const interp = (p: number, values: number[]) => {
  for (let i = 0; i < KEYS.length - 1; i++) {
    if (p <= KEYS[i + 1]) {
      const t = (p - KEYS[i]) / (KEYS[i + 1] - KEYS[i]);
      const e = t * t * (3 - 2 * t);
      return values[i] + (values[i + 1] - values[i]) * e;
    }
  }
  return values[values.length - 1];
};

const Bag = ({ flavor, progress }: { flavor: Flavor; progress: StoryProgress }) => {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock, pointer }) => {
    const g = ref.current;
    if (!g) return;
    const p = progress.current;
    const t = clock.elapsedTime;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, interp(p, ROT_Y) + pointer.x * 0.15, 6, 1 / 60);
    g.rotation.z = THREE.MathUtils.damp(g.rotation.z, interp(p, ROT_Z), 6, 1 / 60);
    g.rotation.x = Math.sin(t * 0.7) * 0.05 - pointer.y * 0.08;
    g.position.y = interp(p, POS_Y) + Math.sin(t * 1.1) * 0.05;
    g.scale.setScalar(interp(p, SCALE) * 1.75);
  });
  return <ChipBagModel ref={ref} flavor={flavor} />;
};

const Ingredients = ({ flavor, progress }: { flavor: Flavor; progress: StoryProgress }) => {
  const kinds = useMemo(() => {
    const list = [...new Set(['potato-slice', ...flavor.ingredients])];
    return Array.from({ length: 10 }, (_, i) => list[i % list.length]);
  }, [flavor]);
  const textures = useTexture(kinds.map((k) => INGREDIENT_SPRITES[k as keyof typeof INGREDIENT_SPRITES]));
  const group = useRef<THREE.Group>(null);
  const slots = useMemo(
    () =>
      kinds.map((_, i) => {
        const a = (i / kinds.length) * Math.PI * 2 + 0.4;
        return {
          x: Math.cos(a) * (2.3 + (i % 3) * 0.4),
          y: Math.sin(a) * 1.5,
          z: i % 2 ? 0.4 : -1,
          appear: 0.25 + (i / kinds.length) * 0.5,
          s: 0.3 + (i % 3) * 0.08,
        };
      }),
    [kinds],
  );
  useFrame(({ clock }) => {
    const p = progress.current;
    group.current?.children.forEach((c, i) => {
      const s = slots[i];
      const k = THREE.MathUtils.clamp((p - s.appear) / 0.12, 0, 1);
      const out = p > 0.92 ? 1 + (p - 0.92) * 6 : 1;
      c.position.set(
        s.x * (0.6 + 0.4 * k) * out,
        s.y * (0.6 + 0.4 * k) * out + Math.sin(clock.elapsedTime + i) * 0.06,
        s.z,
      );
      c.scale.setScalar(s.s * k);
      c.visible = k > 0.01;
    });
  });
  return (
    <group ref={group}>
      {textures.map((tex, i) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        return (
          <Billboard key={i}>
            <mesh>
              <planeGeometry args={[1, 1]} />
              <meshBasicMaterial map={tex} transparent depthWrite={false} toneMapped={false} />
            </mesh>
          </Billboard>
        );
      })}
    </group>
  );
};

export default function ProductStoryScene({
  flavor,
  progress,
  active,
  mobile,
}: {
  flavor: Flavor;
  progress: StoryProgress;
  active: boolean;
  mobile: boolean;
}) {
  return (
    <Canvas
      className="story-canvas"
      frameloop={active ? 'always' : 'never'}
      dpr={[1, mobile ? 1.5 : 2]}
      camera={{ position: [0, mobile ? -0.6 : 0, mobile ? 9 : 6.2], fov: 35 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
    >
      <LightingRig />
      <Suspense fallback={null}>
        <Bag flavor={flavor} progress={progress} />
        <Ingredients flavor={flavor} progress={progress} />
      </Suspense>
      <FloatingChips count={mobile ? 12 : 26} progress={progress} />
      <ContactShadows position={[0, -1.9, 0]} opacity={0.35} scale={8} blur={2.6} far={3} frames={1} />
    </Canvas>
  );
}
