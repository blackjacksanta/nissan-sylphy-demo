import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { scrollState } from '../../state/scrollState';

const STREAMLINE_Z_OFFSETS = [-0.62, -0.32, 0, 0.32, 0.62];

export function AerodynamicStreamlines() {
  const groupRef = useRef<THREE.Group>(null);
  const materialsRef = useRef<THREE.ShaderMaterial[]>([]);

  const curves = useMemo(() => {
    return STREAMLINE_Z_OFFSETS.map((zOffset) => {
      const archLift = Math.abs(zOffset) < 0.4 ? 0.04 : -0.05;
      return new THREE.CatmullRomCurve3([
        new THREE.Vector3(3.6, 0.36, zOffset * 0.9),
        new THREE.Vector3(2.45, 0.66, zOffset * 0.95),
        new THREE.Vector3(1.55, 0.95 + archLift, zOffset),
        new THREE.Vector3(0.45, 1.38 + archLift, zOffset * 0.92),
        new THREE.Vector3(-0.35, 1.56 + archLift, zOffset * 0.88),
        new THREE.Vector3(-1.35, 1.30 + archLift, zOffset * 0.92),
        new THREE.Vector3(-2.35, 0.96, zOffset * 0.96),
        new THREE.Vector3(-3.6, 0.82, zOffset * 1.05),
      ]);
    });
  }, []);

  const geometries = useMemo(() => {
    return curves.map((curve) => new THREE.TubeGeometry(curve, 96, 0.0085, 8, false));
  }, [curves]);

  const shaderMaterials = useMemo(() => {
    const mats = curves.map((_, i) => {
      return new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uOpacity: { value: 0 },
          uOffset: { value: i * 0.17 },
        },
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform float uTime;
          uniform float uOpacity;
          uniform float uOffset;
          varying vec2 vUv;

          void main() {
            float flow = fract(vUv.x * 1.8 - uTime * 0.65 + uOffset);
            float pulse = smoothstep(0.0, 0.25, flow) * (1.0 - smoothstep(0.25, 0.85, flow));
            float edgeFade = smoothstep(0.0, 0.12, vUv.x) * (1.0 - smoothstep(0.85, 1.0, vUv.x));
            vec3 color = mix(vec3(0.58, 0.68, 0.78), vec3(0.96, 0.95, 0.93), pulse);
            float alpha = (0.14 + pulse * 0.86) * edgeFade * uOpacity;
            gl_FragColor = vec4(color, alpha);
          }
        `,
      });
    });
    materialsRef.current = mats;
    return mats;
  }, [curves]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const visibility = scrollState.airflow;
    if (groupRef.current) {
      groupRef.current.visible = visibility > 0.01;
    }
    materialsRef.current.forEach((mat) => {
      mat.uniforms.uTime.value = t;
      mat.uniforms.uOpacity.value = visibility;
    });
  });

  return (
    <group ref={groupRef} visible={false}>
      {geometries.map((geo, idx) => (
        <mesh key={idx} geometry={geo} material={shaderMaterials[idx]} />
      ))}
    </group>
  );
}
