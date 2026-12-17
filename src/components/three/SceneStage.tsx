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
      camera={{ position: [4.6, 1.55, 3.6], fov: 36, near: 0.1, far: 60 }}
      gl={{
        alpha: true,
        antialias: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.15,
      }}
    >
      <StudioLighting />
      <CameraRig />

      <NissanSylphyModel
        paint={paint}
        wheel={wheel}
        showAnnotations={showAnnotations}
      />

      <AerodynamicStreamlines />

      {/* Grounding contact shadow */}
      <ContactShadows
        position={[0, 0.002, 0]}
        opacity={0.78}
        scale={11}
        blur={2.1}
        far={2.6}
        color="#000000"
      />

      {/* Reflective obsidian studio floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <circleGeometry args={[12, 64]} />
        <MeshReflectorMaterial
          blur={[320, 90]}
          resolution={512}
          mixBlur={0.85}
          mixStrength={26}
          roughness={0.42}
          depthScale={1.1}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.35}
          color="#07080a"
          metalness={0.65}
          mirror={0.45}
        />
      </mesh>
    </Canvas>
  );
}
