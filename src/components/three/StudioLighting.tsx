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
    // Overhead studio light subtly follows pointer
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

    // Sweeping rim light in Chapter 01 Emergence + subtle breathing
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
        p < 0.08 ? 2.4 + p * 18 : 3.2,
        damp
      );
    }
  });

  return (
    <>
      <ambientLight intensity={0.14} color="#c7d0d9" />

      {/* Subtle cursor-following overhead softbox spotlight */}
      <spotLight
        ref={cursorSpotRef}
        position={[0, 6.2, 0]}
        angle={0.55}
        penumbra={0.9}
        intensity={48}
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
        intensity={3.0}
        color="#dce6f2"
      />

      {/* Warm Front-Right Key Rim */}
      <directionalLight
        position={[5.0, 2.2, 3.8]}
        intensity={1.65}
        color="#f7efe4"
      />

      {/* Studio Softbox HDRI Environment for Clear-Coat Reflections */}
      <Environment resolution={256} frames={1}>
        <group rotation={[-Math.PI / 3, 0, 0]}>
          {/* Main overhead long softbox strip */}
          <Lightformer
            form="rect"
            intensity={3.4}
            color="#f5f3ee"
            scale={[9, 1.4, 1]}
            position={[0, 4.5, 0]}
            rotation={[Math.PI / 2, 0, 0]}
          />
          {/* Side horizon rim strip */}
          <Lightformer
            form="rect"
            intensity={2.2}
            color="#cfd8e3"
            scale={[10, 0.55, 1]}
            position={[0, 1.2, -5.5]}
          />
          <Lightformer
            form="rect"
            intensity={1.8}
            color="#e9e4dc"
            scale={[10, 0.45, 1]}
            position={[0, 1.1, 5.5]}
            rotation={[0, Math.PI, 0]}
          />
          {/* Front fascia accent softbox */}
          <Lightformer
            form="ring"
            intensity={1.6}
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
