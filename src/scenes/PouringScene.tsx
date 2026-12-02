import { Suspense, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei';
import type { Flavor } from '../types/index.ts';
import { ChipBagModel } from '../components/three/ChipBagModel.tsx';
import { LightingRig } from '../components/three/LightingRig.tsx';
import {
  BAG_H,
  bowlInnerRadius,
  createBowlGeometry,
  createChipGeometry,
  getChipTexture,
} from '../components/three/geometry.ts';

export interface PourProgress {
  current: number;
}

const BOWL_R = 1.5;
const BOWL_H = 1.05;
const BAG_SCALE = 1.55;
const POUR_START = 0.3;
const POUR_END = 0.76;
const FALL = 0.075;

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const ease = (t: number) => t * t * (3 - 2 * t);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Deterministic bag choreography as a pure function of progress (safe for reverse scrolling). */
const bagPose = (p: number) => {
  const enter = ease(clamp01(p / 0.18));
  const tilt = ease(clamp01((p - 0.16) / 0.14));
  const back = ease(clamp01((p - 0.8) / 0.15));
  const x = lerp(lerp(-7.5, 1.55, enter), 2.75, back);
  const y = lerp(lerp(0.4, 2.85, enter), BAG_H * BAG_SCALE * 0.5 + 0.02, back);
  const z = lerp(lerp(0.6, 0, enter), 0.4, back);
  const shake = p > POUR_START && p < POUR_END ? Math.sin(p * 220) * 0.03 : 0;
  const rz = lerp(lerp(lerp(0.25, 0.35, enter), 2.2, tilt) + shake, -0.08, back);
  const ry = lerp(0.35, -0.5, back);
  return { x, y, z, rz, ry };
};

const mouthOf = (pose: ReturnType<typeof bagPose>) => {
  const top = (BAG_H / 2) * BAG_SCALE * 0.94;
  return new THREE.Vector3(pose.x - Math.sin(pose.rz) * top, pose.y + Math.cos(pose.rz) * top, pose.z);
};

const rand = (seed: number) => {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
};

const Bag = ({ flavor, progress }: { flavor: Flavor; progress: PourProgress }) => {
  const ref = useRef<THREE.Group>(null);
  useFrame(() => {
    const g = ref.current;
    if (!g) return;
    const s = bagPose(progress.current);
    g.position.set(s.x, s.y, s.z);
    g.rotation.set(0, s.ry, s.rz);
  });
  return <ChipBagModel ref={ref} flavor={flavor} scale={BAG_SCALE} />;
};

const PouringChips = ({ count, progress }: { count: number; progress: PourProgress }) => {
  const ref = useRef<THREE.InstancedMesh>(null);
  const geo = useMemo(() => createChipGeometry(5, 5, 24), []);
  const chips = useMemo(() => {
    const r = rand(42);
    return Array.from({ length: count }, (_, i) => {
      const f = i / count;
      const y = 0.1 + f * 0.95 + r() * 0.06;
      const limit =
        bowlInnerRadius(Math.min(y, BOWL_H * 0.96), BOWL_R, BOWL_H) *
        (y > 0.9 ? Math.max(0.25, 1 - (y - 0.9) * 3.2) : 0.86);
      const a = r() * Math.PI * 2;
      const rr = Math.sqrt(r()) * limit;
      return {
        release: POUR_START + (POUR_END - POUR_START - FALL) * f,
        rest: new THREE.Vector3(Math.cos(a) * rr, y, Math.sin(a) * rr * 0.9),
        rot: new THREE.Euler(-Math.PI / 2 + (r() - 0.5) * 1.1, (r() - 0.5) * 0.6, r() * Math.PI * 2),
        jitter: new THREE.Vector3((r() - 0.5) * 0.25, 0, (r() - 0.5) * 0.25),
        spin: (r() - 0.5) * 10,
        s: 0.2 + r() * 0.06,
      };
    });
  }, [count]);
  const m = useMemo(() => new THREE.Object3D(), []);

  useFrame(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const p = progress.current;
    const pose = bagPose(Math.min(p, POUR_END));
    const mouth = mouthOf(pose);
    chips.forEach((c, i) => {
      const t = clamp01((p - c.release) / FALL);
      if (t <= 0) {
        m.position.copy(mouth);
        m.scale.setScalar(0.0001);
      } else {
        const start = mouth.clone().add(c.jitter);
        m.position.set(lerp(start.x, c.rest.x, t), lerp(start.y, c.rest.y, t * t), lerp(start.z, c.rest.z, t));
        m.rotation.set(c.rot.x + (1 - t) * c.spin, c.rot.y + (1 - t) * c.spin * 0.5, c.rot.z);
        m.scale.setScalar(c.s);
      }
      m.updateMatrix();
      mesh.setMatrixAt(i, m.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[geo, undefined, count]} frustumCulled={false} castShadow>
      <meshStandardMaterial map={getChipTexture()} roughness={0.5} side={THREE.DoubleSide} />
    </instancedMesh>
  );
};

const GlassBowl = ({ simple }: { simple: boolean }) => {
  const geo = useMemo(() => createBowlGeometry(BOWL_R, BOWL_H), []);
  return (
    <group>
      <mesh geometry={geo} renderOrder={2}>
        {simple ? (
          <meshStandardMaterial
            color="#ffffff"
            transparent
            opacity={0.22}
            roughness={0.05}
            metalness={0.1}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        ) : (
          <meshPhysicalMaterial
            color="#ffffff"
            transmission={1}
            thickness={0.12}
            roughness={0.02}
            ior={1.3}
            metalness={0}
            envMapIntensity={0.6}
            specularIntensity={0.6}
            transparent
            opacity={1}
          />
        )}
      </mesh>
      <mesh position={[0, BOWL_H + 0.006, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[BOWL_R - 0.02, 0.022, 10, 96]} />
        <meshStandardMaterial color="#ffffff" transparent opacity={0.75} roughness={0.1} />
      </mesh>
    </group>
  );
};

const Table = () => {
  const tex = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 256;
    const ctx = c.getContext('2d')!;
    ctx.fillStyle = '#c98f52';
    ctx.fillRect(0, 0, 1024, 256);
    const r = rand(9);
    for (let i = 0; i < 140; i++) {
      ctx.strokeStyle = `rgba(${110 + r() * 40},${60 + r() * 30},${25},${0.12 + r() * 0.18})`;
      ctx.lineWidth = 1 + r() * 3;
      ctx.beginPath();
      const y = r() * 256;
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(300, y + (r() - 0.5) * 20, 700, y + (r() - 0.5) * 20, 1024, y + (r() - 0.5) * 10);
      ctx.stroke();
    }
    for (let k = 1; k < 4; k++) {
      ctx.fillStyle = 'rgba(80,40,10,0.35)';
      ctx.fillRect(0, k * 64, 1024, 2);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(3, 1);
    return t;
  }, []);
  return (
    <mesh position={[0, -0.15, 0.5]} receiveShadow>
      <boxGeometry args={[40, 0.3, 7]} />
      <meshStandardMaterial map={tex} roughness={0.7} />
    </mesh>
  );
};

export default function PouringScene({
  flavor,
  progress,
  active,
  mobile,
}: {
  flavor: Flavor;
  progress: PourProgress;
  active: boolean;
  mobile: boolean;
}) {
  return (
    <Canvas
      className="pour-canvas"
      frameloop={active ? 'always' : 'never'}
      dpr={[1, mobile ? 1.5 : 2]}
      camera={{ position: [0, 2.6, mobile ? 12 : 8.2], fov: 34 }}
      onCreated={({ camera }) => camera.lookAt(0.4, 1.35, 0)}
      gl={{ alpha: true, antialias: true }}
    >
      <LightingRig warm />
      <Table />
      <group position={[mobile ? 0.15 : 0.6, 0, 0]} scale={mobile ? 0.72 : 1}>
        <GlassBowl simple={mobile} />
        <PouringChips count={mobile ? 40 : 72} progress={progress} />
        <Suspense fallback={null}>
          <Bag flavor={flavor} progress={progress} />
        </Suspense>
        <ContactShadows position={[0, 0.005, 0]} opacity={0.4} scale={10} blur={2.2} far={4} resolution={512} />
      </group>
    </Canvas>
  );
}
