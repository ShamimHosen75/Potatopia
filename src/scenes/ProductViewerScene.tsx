import { Suspense, useEffect, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei';
import type { Flavor } from '../types/index.ts';
import { ChipBagModel } from '../components/three/ChipBagModel.tsx';
import { LightingRig } from '../components/three/LightingRig.tsx';
import { FloatingChips } from '../components/three/FloatingChips.tsx';

export interface ViewerControl {
  targetY: number;
  targetX: number;
  zoom: number;
  auto: boolean;
}

const Rig = ({ flavor, control }: { flavor: Flavor; control: ViewerControl }) => {
  const ref = useRef<THREE.Group>(null);
  const { camera, gl } = useThree();
  const drag = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const el = gl.domElement;
    const down = (e: PointerEvent) => {
      drag.current = { x: e.clientX, y: e.clientY };
      control.auto = false;
      el.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!drag.current) return;
      control.targetY += (e.clientX - drag.current.x) * 0.012;
      control.targetX = THREE.MathUtils.clamp(control.targetX + (e.clientY - drag.current.y) * 0.008, -0.7, 0.7);
      drag.current = { x: e.clientX, y: e.clientY };
    };
    const up = () => (drag.current = null);
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      control.zoom = THREE.MathUtils.clamp(control.zoom - e.deltaY * 0.0015, 0.7, 1.6);
    };
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    el.addEventListener('wheel', wheel, { passive: false });
    el.style.touchAction = 'none';
    el.style.cursor = 'grab';
    return () => {
      el.removeEventListener('pointerdown', down);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', up);
      el.removeEventListener('pointercancel', up);
      el.removeEventListener('wheel', wheel);
    };
  }, [gl, control]);

  useFrame((_, dt) => {
    const g = ref.current;
    if (!g) return;
    if (control.auto) control.targetY += dt * 0.6;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, control.targetY, 7, dt);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, control.targetX, 7, dt);
    const z = 5.2 / control.zoom;
    camera.position.z = THREE.MathUtils.damp(camera.position.z, z, 6, dt);
  });

  return <ChipBagModel ref={ref} flavor={flavor} scale={2.3} />;
};

export default function ProductViewerScene({ flavor, control }: { flavor: Flavor; control: ViewerControl }) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 5.2], fov: 35 }}
      gl={{ alpha: true, antialias: true }}
      aria-label={`3D view of ${flavor.productName}`}
    >
      <LightingRig />
      <Suspense fallback={null}>
        <Rig flavor={flavor} control={control} />
      </Suspense>
      <FloatingChips count={10} radius={[1.8, 2.6]} scale={0.13} />
      <ContactShadows position={[0, -1.9, 0]} opacity={0.35} scale={6} blur={2.4} far={3} />
    </Canvas>
  );
}
