import { forwardRef, useMemo } from 'react';
import * as THREE from 'three';
import { useTexture } from '@react-three/drei';
import type { Flavor } from '../../types/index.ts';
import { createBagFaceGeometry } from './geometry.ts';

let sharedFace: THREE.BufferGeometry | null = null;
const getFace = () => (sharedFace ??= createBagFaceGeometry());

/** Reusable chips bag: one shared geometry, per-flavor texture set. */
export const ChipBagModel = forwardRef<THREE.Group, { flavor: Flavor } & JSX.IntrinsicElements['group']>(
  ({ flavor, ...props }, ref) => {
    const [front, back] = useTexture([flavor.images.front, flavor.images.back]);
    useMemo(() => {
      for (const t of [front, back]) {
        t.colorSpace = THREE.SRGBColorSpace;
        t.anisotropy = 8;
      }
    }, [front, back]);
    const face = getFace();
    return (
      <group ref={ref} {...props} dispose={null}>
        <mesh geometry={face} castShadow>
          <meshStandardMaterial map={front} alphaTest={0.5} roughness={0.32} metalness={0.22} envMapIntensity={1.1} />
        </mesh>
        <mesh geometry={face} rotation={[0, Math.PI, 0]} castShadow>
          <meshStandardMaterial map={back} alphaTest={0.5} roughness={0.32} metalness={0.22} envMapIntensity={1.1} />
        </mesh>
      </group>
    );
  },
);
ChipBagModel.displayName = 'ChipBagModel';
