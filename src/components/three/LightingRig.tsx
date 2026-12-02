import { Environment, Lightformer } from '@react-three/drei';

/** Studio lighting built from Lightformers (no external HDRI download). */
export const LightingRig = ({ warm = false, intensity = 1 }: { warm?: boolean; intensity?: number }) => (
  <>
    <ambientLight intensity={0.45 * intensity} />
    <directionalLight position={[3, 5, 4]} intensity={1.6 * intensity} color={warm ? '#fff1d6' : '#ffffff'} />
    <directionalLight position={[-4, 2, -3]} intensity={0.6 * intensity} color="#ffe2b8" />
    <Environment resolution={128} frames={1}>
      <Lightformer form="rect" intensity={3} position={[0, 3, 4]} scale={[8, 3, 1]} />
      <Lightformer
        form="rect"
        intensity={1.6}
        position={[-5, 1, 1]}
        rotation-y={Math.PI / 2}
        scale={[6, 4, 1]}
        color={warm ? '#ffd28a' : '#ffffff'}
      />
      <Lightformer form="rect" intensity={1.2} position={[5, 1, -1]} rotation-y={-Math.PI / 2} scale={[6, 4, 1]} />
      <Lightformer form="ring" intensity={2} position={[2, 4, -4]} scale={2} />
    </Environment>
  </>
);
