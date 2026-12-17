import * as THREE from 'three';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, MeshReflectorMaterial } from '@react-three/drei';
import { PaintOption, WheelOption } from '../../data/sylphyData';
import { NissanSylphyModel } from './NissanSylphyModel';
import { StudioLighting } from './StudioLighting';
import { AerodynamicStreamlines } from './AerodynamicStreamlines';
import { CameraRig } from './CameraRig';

interface SceneStageProps {
  paint: PaintOption;
  wheel: WheelOption;
  showAnnotations: boolean;
}

export function SceneStage({ paint, wheel, showAnnotations }: SceneStageProps) {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [4.55, 1.48, 3.55], fov: 36, near: 0.1, far: 60 }}
      gl={{
        alpha: true,
        antialias: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.08,
      }}
    >
      <fog attach="fog" args={['#080808', 8, 20]} />
      <StudioLighting />
      <CameraRig />

      <NissanSylphyModel
        paint={paint}
        wheel={wheel}
        showAnnotations={showAnnotations}
      />

      <AerodynamicStreamlines />

      <ContactShadows
        position={[0, 0.002, 0]}
        opacity={0.82}
        scale={11}
        blur={2.1}
        far={2.6}
        color="#000000"
      />

      {/* Glossy dark reflective studio floor fading smoothly into #080808 */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <circleGeometry args={[14, 64]} />
        <MeshReflectorMaterial
          blur={[320, 90]}
          resolution={512}
          mixBlur={0.9}
          mixStrength={14}
          roughness={0.52}
          depthScale={1.0}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.35}
          color="#060709"
          metalness={0.42}
          mirror={0.35}
        />
      </mesh>
    </Canvas>
  );
}
