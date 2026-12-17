import { useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { scrollState } from '../../state/scrollState';

interface CameraWaypoint {
  pos: [number, number, number];
  look: [number, number, number];
}

// 8 storytelling waypoints matching STORY_CHAPTERS
const WAYPOINTS: CameraWaypoint[] = [
  // 01 Emergence (Hero 3/4 front-left)
  { pos: [4.6, 1.55, 3.6], look: [0.15, 0.62, 0] },
  // 02 Fascia & Boomerang LEDs (Tight front-3/4 orbit)
  { pos: [3.25, 0.92, 1.65], look: [1.95, 0.58, 0.15] },
  // 03 Exploded Architecture (Elevated wide 3/4)
  { pos: [4.4, 2.55, 4.4], look: [0.0, 0.72, 0] },
  // 04 Engineering Telemetry (Slightly rotated exploded view for annotations)
  { pos: [2.8, 2.35, 5.1], look: [0.0, 0.75, 0] },
  // 05 Powertrain Core (Zoom into 1.6L DIG-T & CVT)
  { pos: [2.25, 1.25, 1.55], look: [1.35, 0.62, 0.0] },
  // 06 Aerodynamic Flow (Low side-3/4 profile to see streamlines)
  { pos: [0.65, 1.38, 4.65], look: [0.0, 0.78, 0] },
  // 07 Reassembly (Smooth front-right 3/4)
  { pos: [4.5, 1.55, -3.5], look: [0.1, 0.62, 0] },
  // 08 Configurator Studio (Clean showroom 3/4)
  { pos: [4.3, 1.48, 3.35], look: [0.15, 0.60, 0] },
];

export function CameraRig() {
  const { camera } = useThree();
  const targetLook = useRef(new THREE.Vector3(0.15, 0.62, 0));
  const desiredPos = useRef(new THREE.Vector3());
  const desiredLook = useRef(new THREE.Vector3());

  useFrame((_, delta) => {
    const p = THREE.MathUtils.clamp(scrollState.progress, 0, 1);
    const totalSegments = WAYPOINTS.length - 1;
    const scaled = p * totalSegments;
    const idx = Math.min(Math.floor(scaled), totalSegments - 1);
    const t = scaled - idx;
    // Smoothstep easing between waypoints
    const smoothT = t * t * (3 - 2 * t);

    const a = WAYPOINTS[idx];
    const b = WAYPOINTS[idx + 1];

    desiredPos.current.set(
      THREE.MathUtils.lerp(a.pos[0], b.pos[0], smoothT),
      THREE.MathUtils.lerp(a.pos[1], b.pos[1], smoothT),
      THREE.MathUtils.lerp(a.pos[2], b.pos[2], smoothT)
    );

    desiredLook.current.set(
      THREE.MathUtils.lerp(a.look[0], b.look[0], smoothT),
      THREE.MathUtils.lerp(a.look[1], b.look[1], smoothT),
      THREE.MathUtils.lerp(a.look[2], b.look[2], smoothT)
    );

    // Subtle pointer-driven camera orbiting
    const orbitYaw = scrollState.pointerX * 0.28;
    const orbitPitch = scrollState.pointerY * 0.14;
    desiredPos.current.x += orbitYaw * 0.65;
    desiredPos.current.z += orbitYaw * 0.45;
    desiredPos.current.y += orbitPitch * 0.45;

    const damp = 1 - Math.exp(-5.5 * delta);
    camera.position.lerp(desiredPos.current, damp);
    targetLook.current.lerp(desiredLook.current, damp);
    camera.lookAt(targetLook.current);
  });

  return null;
}
