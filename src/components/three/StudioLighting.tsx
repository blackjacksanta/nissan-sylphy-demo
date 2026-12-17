import { useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { scrollState } from '../../state/scrollState';

export function StudioLighting() {
  const cursorSpotRef = useRef<THREE.SpotLight>(null);
  const rimSweepRef = useRef<THREE.DirectionalLight>(null);

  useFrame((state, delta) => {
    const damp = 1 - Math.exp(-5 * delta);
    if (cursorSpotRef.current) {
      const targetX = scrollState.pointerX * 2.4;
      const targetZ = scrollState.pointerY * 1.6;
      cursorSpotRef.current.position.x = THREE.MathUtils.lerp(
        cursorSpotRef.current.position.x,
        targetX,
        damp
      );
      cursorSpotRef.current.position.z = THREE.MathUtils.lerp(
        cursorSpotRef.current.position.z,
        targetZ,
        damp
      );
    }

    if (rimSweepRef.current) {
      const p = scrollState.progress;
      const t = state.clock.getElapsedTime();
      const sweepX = p < 0.14 ? Math.sin(p * 24 + t * 0.4) * 5 : -4.2;
      rimSweepRef.current.position.x = THREE.MathUtils.lerp(
        rimSweepRef.current.position.x,
        sweepX,
        damp
      );
      rimSweepRef.current.intensity = THREE.MathUtils.lerp(
        rimSweepRef.current.intensity,
        p < 0.08 ? 2.0 + p * 12 : 2.6,
        damp
      );
    }
  });

  return (
    <>
      <ambientLight intensity={0.28} color="#d6dce4" />

      {/* Subtle cursor-following overhead softbox spotlight */}
      <spotLight
        ref={cursorSpotRef}
        position={[0, 6.2, 0]}
        angle={0.58}
        penumbra={0.95}
        intensity={26}
        distance={18}
        color="#f6f4ef"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0002}
      />

      {/* Sweeping Rim Light */}
      <directionalLight
        ref={rimSweepRef}
        position={[-4.2, 3.2, -4.5]}
        intensity={2.4}
        color="#dce6f2"
      />

      {/* Front-Left Studio Softbox Fill (illuminates Pearl White flank & gunmetal wheels) */}
      <directionalLight
        position={[4.5, 2.0, 5.2]}
        intensity={1.55}
        color="#f5f1e8"
      />

      {/* Front-Right Studio Softbox Fill */}
      <directionalLight
        position={[4.2, 1.8, -4.8]}
        intensity={1.1}
        color="#dce3ec"
      />

      {/* Studio Softbox HDRI Environment */}
      <Environment resolution={256} frames={1}>
        <group rotation={[-Math.PI / 3, 0, 0]}>
          <Lightformer
            form="rect"
            intensity={2.6}
            color="#f5f3ee"
            scale={[9, 1.4, 1]}
            position={[0, 4.5, 0]}
            rotation={[Math.PI / 2, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={2.0}
            color="#cfd8e3"
            scale={[10, 0.75, 1]}
            position={[0, 1.3, -5.5]}
          />
          <Lightformer
            form="rect"
            intensity={2.2}
            color="#eae5d9"
            scale={[10, 0.75, 1]}
            position={[0, 1.2, 5.5]}
            rotation={[0, Math.PI, 0]}
          />
          <Lightformer
            form="ring"
            intensity={1.4}
            color="#ffffff"
            scale={2.5}
            position={[6, 1.8, 1.5]}
            rotation={[0, -Math.PI / 2, 0]}
          />
        </group>
      </Environment>
    </>
  );
}
