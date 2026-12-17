import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Html, Text } from '@react-three/drei';
import { PaintOption, TECH_ANNOTATIONS, WheelOption } from '../../data/sylphyData';
import { scrollState } from '../../state/scrollState';

interface NissanSylphyModelProps {
  paint: PaintOption;
  wheel: WheelOption;
  showAnnotations: boolean;
}

/**
 * Procedural 3D Nissan Sylphy (B17) Sedan
 * Sculpted multi-part automotive geometry so front grille, headlights,
 * fog lamps, wheels, side skirts, spoiler, and taillights sit proud and crisp.
 */
export function NissanSylphyModel({
  paint,
  wheel,
  showAnnotations,
}: NissanSylphyModelProps) {
  const rootRef = useRef<THREE.Group>(null);
  const bodyRef = useRef<THREE.Group>(null);
  const cabinRef = useRef<THREE.Group>(null);
  const chassisRef = useRef<THREE.Group>(null);
  const engineRef = useRef<THREE.Group>(null);
  const suspensionRef = useRef<THREE.Group>(null);
  const wheelFLRef = useRef<THREE.Group>(null);
  const wheelFRRef = useRef<THREE.Group>(null);
  const wheelRLRef = useRef<THREE.Group>(null);
  const wheelRRRef = useRef<THREE.Group>(null);

  // Lower body core (side silhouette, narrower so front/rear fascias and fenders sculpt cleanly)
  const bodyGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(2.18, 0.22);
    shape.bezierCurveTo(2.24, 0.34, 2.24, 0.54, 2.12, 0.66);
    shape.bezierCurveTo(1.80, 0.78, 1.35, 0.87, 0.94, 0.92);
    shape.bezierCurveTo(0.58, 1.19, 0.20, 1.40, -0.22, 1.42);
    shape.bezierCurveTo(-0.76, 1.42, -1.24, 1.21, -1.76, 1.01);
    shape.bezierCurveTo(-2.06, 0.97, -2.18, 0.87, -2.20, 0.68);
    shape.bezierCurveTo(-2.22, 0.44, -2.16, 0.25, -2.06, 0.22);

    // Rear wheel arch cutout
    shape.lineTo(-1.74, 0.22);
    shape.absarc(-1.36, 0.33, 0.38, Math.PI, 0, true);
    // Rocker panel
    shape.lineTo(0.98, 0.21);
    // Front wheel arch cutout
    shape.absarc(1.36, 0.33, 0.38, Math.PI, 0, true);
    shape.lineTo(2.18, 0.22);

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 1.44,
      bevelEnabled: true,
      bevelSegments: 8,
      steps: 2,
      bevelSize: 0.08,
      bevelThickness: 0.10,
      curveSegments: 32,
    });
    geo.translate(0, 0, -0.72);
    geo.computeVertexNormals();
    return geo;
  }, []);

  // Greenhouse / window glass silhouette (slightly inset for crisp pillar definition)
  const glassGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0.90, 0.94);
    shape.bezierCurveTo(0.56, 1.17, 0.18, 1.37, -0.22, 1.38);
    shape.bezierCurveTo(-0.74, 1.38, -1.18, 1.18, -1.64, 1.01);
    shape.lineTo(-1.48, 0.93);
    shape.lineTo(0.84, 0.92);
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 1.30,
      bevelEnabled: true,
      bevelSegments: 5,
      bevelSize: 0.04,
      bevelThickness: 0.06,
      curveSegments: 24,
    });
    geo.translate(0, 0, -0.65);
    geo.computeVertexNormals();
    return geo;
  }, []);

  const materials = useMemo(() => {
    const carPaint = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(paint.hex),
      metalness: paint.metallic,
      roughness: paint.roughness,
      clearcoat: paint.clearcoat,
      clearcoatRoughness: 0.06,
      envMapIntensity: 1.35,
    });

    const chrome = new THREE.MeshStandardMaterial({
      color: '#ebedf0',
      metalness: 0.96,
      roughness: 0.12,
      envMapIntensity: 1.8,
    });

    const darkBezel = new THREE.MeshStandardMaterial({
      color: '#14161a',
      metalness: 0.35,
      roughness: 0.5,
    });

    const smokedGlass = new THREE.MeshPhysicalMaterial({
      color: '#0e1116',
      metalness: 0.15,
      roughness: 0.06,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      transmission: 0.32,
      transparent: true,
      opacity: 0.9,
      ior: 1.52,
    });

    const clearSmokedOptics = new THREE.MeshPhysicalMaterial({
      color: '#e2e8f0',
      metalness: 0.1,
      roughness: 0.05,
      transmission: 0.65,
      transparent: true,
      opacity: 0.85,
      ior: 1.5,
      clearcoat: 1.0,
    });

    const drlGlow = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      emissive: '#ffffff',
      emissiveIntensity: 3.8,
      toneMapped: false,
    });

    const tailRedGlow = new THREE.MeshStandardMaterial({
      color: '#e01928',
      emissive: '#d61422',
      emissiveIntensity: 2.6,
      toneMapped: false,
    });

    const tailClear = new THREE.MeshStandardMaterial({
      color: '#e2e6ec',
      metalness: 0.4,
      roughness: 0.18,
    });

    const rubber = new THREE.MeshStandardMaterial({
      color: '#17191c',
      metalness: 0.05,
      roughness: 0.85,
    });

    const leather = new THREE.MeshStandardMaterial({
      color: '#1e2024',
      metalness: 0.08,
      roughness: 0.6,
    });

    const alloyEngine = new THREE.MeshStandardMaterial({
      color: '#9aa1a9',
      metalness: 0.88,
      roughness: 0.28,
    });

    const plateMat = new THREE.MeshStandardMaterial({
      color: '#e6e8eb',
      metalness: 0.25,
      roughness: 0.35,
    });

    return {
      carPaint,
      chrome,
      darkBezel,
      smokedGlass,
      clearSmokedOptics,
      drlGlow,
      tailRedGlow,
      tailClear,
      rubber,
      leather,
      alloyEngine,
      plateMat,
    };
  }, [paint]);

  useFrame((_, delta) => {
    const e = scrollState.explode;
    const damp = 1 - Math.exp(-8 * delta);

    if (bodyRef.current) {
      bodyRef.current.position.y = THREE.MathUtils.lerp(bodyRef.current.position.y, e * 0.92, damp);
    }
    if (cabinRef.current) {
      cabinRef.current.position.y = THREE.MathUtils.lerp(cabinRef.current.position.y, e * 0.44, damp);
    }
    if (engineRef.current) {
      engineRef.current.position.y = THREE.MathUtils.lerp(engineRef.current.position.y, e * 0.34, damp);
      engineRef.current.position.x = THREE.MathUtils.lerp(engineRef.current.position.x, e * 0.26, damp);
    }
    if (chassisRef.current) {
      chassisRef.current.position.y = THREE.MathUtils.lerp(chassisRef.current.position.y, -e * 0.16, damp);
    }
    if (suspensionRef.current) {
      suspensionRef.current.position.y = THREE.MathUtils.lerp(suspensionRef.current.position.y, -e * 0.24, damp);
    }

    const wheelOut = e * 0.38;
    if (wheelFLRef.current) wheelFLRef.current.position.z = THREE.MathUtils.lerp(wheelFLRef.current.position.z, 0.82 + wheelOut, damp);
    if (wheelFRRef.current) wheelFRRef.current.position.z = THREE.MathUtils.lerp(wheelFRRef.current.position.z, -0.82 - wheelOut, damp);
    if (wheelRLRef.current) wheelRLRef.current.position.z = THREE.MathUtils.lerp(wheelRLRef.current.position.z, 0.82 + wheelOut, damp);
    if (wheelRRRef.current) wheelRRRef.current.position.z = THREE.MathUtils.lerp(wheelRRRef.current.position.z, -0.82 - wheelOut, damp);
  });

  const renderWheel = (side: 'left' | 'right') => {
    const isLeft = side === 'left';
    const pairCount = wheel.spokeStyle === 'gunmetal' ? 5 : wheel.spokeStyle === 'multispoke' ? 10 : 7;

    return (
      <group rotation={[0, isLeft ? 0 : Math.PI, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={materials.rubber} castShadow receiveShadow>
          <cylinderGeometry args={[0.33, 0.33, 0.23, 40]} />
        </mesh>
        <mesh position={[0, 0, 0.11]} material={materials.rubber}>
          <torusGeometry args={[0.27, 0.055, 16, 40]} />
        </mesh>
        <mesh position={[0, 0, -0.11]} material={materials.rubber}>
          <torusGeometry args={[0.27, 0.055, 16, 40]} />
        </mesh>

        {/* Brake disc & caliper */}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.02]}>
          <cylinderGeometry args={[0.175, 0.175, 0.025, 32]} />
          <meshStandardMaterial color="#808892" metalness={0.9} roughness={0.25} />
        </mesh>
        <mesh position={[-0.08, 0.08, 0.03]}>
          <boxGeometry args={[0.085, 0.10, 0.045]} />
          <meshStandardMaterial color="#343840" metalness={0.65} roughness={0.35} />
        </mesh>

        {/* Alloy outer barrel & center hub */}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.04]}>
          <cylinderGeometry args={[0.228, 0.228, 0.14, 36, 1, true]} />
          <meshStandardMaterial color={wheel.accentColor} metalness={0.85} roughness={0.25} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, 0, 0.108]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.058, 0.062, 0.032, 24]} />
          <meshStandardMaterial color={wheel.rimColor} metalness={0.9} roughness={0.18} />
        </mesh>

        {Array.from({ length: pairCount }).map((_, idx) => {
          const angle = (idx / pairCount) * Math.PI * 2;
          if (wheel.spokeStyle === 'gunmetal') {
            return (
              <group key={idx} rotation={[0, 0, angle]}>
                <mesh position={[0.026, 0.13, 0.102]} rotation={[0, 0, -0.14]}>
                  <boxGeometry args={[0.022, 0.18, 0.024]} />
                  <meshStandardMaterial color={wheel.rimColor} metalness={0.88} roughness={0.22} />
                </mesh>
                <mesh position={[-0.026, 0.13, 0.102]} rotation={[0, 0, 0.14]}>
                  <boxGeometry args={[0.022, 0.18, 0.024]} />
                  <meshStandardMaterial color={wheel.rimColor} metalness={0.88} roughness={0.22} />
                </mesh>
              </group>
            );
          }

          const twist = wheel.spokeStyle === 'turbine' ? 0.24 : 0;
          return (
            <group key={idx} rotation={[0, 0, angle]}>
              <mesh position={[0, 0.128, 0.102]} rotation={[0, 0, twist]}>
                <boxGeometry args={[0.022, 0.18, 0.024]} />
                <meshStandardMaterial color={wheel.rimColor} metalness={0.92} roughness={0.16} />
              </mesh>
            </group>
          );
        })}
      </group>
    );
  };

  return (
    <group ref={rootRef}>
      {/* 1. BODY SHELL GROUP */}
      <group ref={bodyRef}>
        <mesh geometry={bodyGeometry} material={materials.carPaint} castShadow receiveShadow />
        <mesh geometry={glassGeometry} material={materials.smokedGlass} />

        {/* Brushed chrome window trim & door handles */}
        {[0.68, -0.68].map((zPos, i) => (
          <mesh key={i} position={[-0.25, 1.38, zPos]} rotation={[0, 0, -0.05]} material={materials.chrome}>
            <boxGeometry args={[1.48, 0.018, 0.02]} />
          </mesh>
        ))}

        {/* Side skirts, chrome handles & mirrors */}
        {[0.82, -0.82].map((zPos, i) => (
          <group key={i}>
            <mesh position={[-0.18, 0.19, zPos * 0.98]} material={materials.carPaint} castShadow>
              <boxGeometry args={[1.98, 0.075, 0.075]} />
            </mesh>
            <mesh position={[0.18, 0.81, zPos]} material={materials.chrome}>
              <boxGeometry args={[0.18, 0.026, 0.025]} />
            </mesh>
            <mesh position={[-0.64, 0.83, zPos]} material={materials.chrome}>
              <boxGeometry args={[0.17, 0.026, 0.025]} />
            </mesh>
            <group position={[0.68, 0.96, zPos * 1.07]}>
              <mesh material={materials.carPaint} castShadow>
                <boxGeometry args={[0.18, 0.085, 0.14]} />
              </mesh>
              <mesh position={[0.04, 0, zPos > 0 ? 0.072 : -0.072]} material={materials.drlGlow}>
                <boxGeometry args={[0.10, 0.012, 0.01]} />
              </mesh>
            </group>
          </group>
        ))}

        {/* FRONT FASCIA (Proud at x = 2.28..2.36 so every detail is 100% visible) */}
        <group position={[2.30, 0.48, 0]}>
          {/* Trapezoidal dark slatted grille core */}
          <mesh position={[0.01, 0.03, 0]} material={materials.darkBezel}>
            <boxGeometry args={[0.06, 0.25, 0.78]} />
          </mesh>
          {/* Horizontal chrome-tipped slats */}
          {[0.09, 0.03, -0.03].map((yOff, i) => (
            <mesh key={i} position={[0.044, yOff, 0]} material={materials.chrome}>
              <boxGeometry args={[0.018, 0.014, 0.70 - i * 0.05]} />
            </mesh>
          ))}
          {/* Trapezoidal Chrome Grille Surround */}
          <mesh position={[0.046, 0.155, 0]} material={materials.chrome}>
            <boxGeometry args={[0.026, 0.028, 0.82]} />
          </mesh>
          <mesh position={[0.046, -0.095, 0]} material={materials.chrome}>
            <boxGeometry args={[0.026, 0.028, 0.62]} />
          </mesh>
          <mesh position={[0.046, 0.03, 0.36]} rotation={[0.32, 0, 0]} material={materials.chrome}>
            <boxGeometry args={[0.026, 0.27, 0.028]} />
          </mesh>
          <mesh position={[0.046, 0.03, -0.36]} rotation={[-0.32, 0, 0]} material={materials.chrome}>
            <boxGeometry args={[0.026, 0.27, 0.028]} />
          </mesh>
          {/* Centered Nissan Badge */}
          <mesh position={[0.058, 0.03, 0]} rotation={[0, 0, Math.PI / 2]} material={materials.chrome}>
            <cylinderGeometry args={[0.062, 0.062, 0.02, 24]} />
          </mesh>

          {/* Lower Black Grille Intake */}
          <mesh position={[0.0, -0.21, 0]} material={materials.darkBezel}>
            <boxGeometry args={[0.06, 0.13, 0.86]} />
          </mesh>

          {/* Clean Front "SYLPHY" Plate */}
          <group position={[0.054, -0.15, 0]} rotation={[0, Math.PI / 2, 0]}>
            <mesh material={materials.plateMat}>
              <boxGeometry args={[0.34, 0.11, 0.016]} />
            </mesh>
            <Text
              position={[0, 0, 0.011]}
              fontSize={0.054}
              color="#141619"
              letterSpacing={0.14}
              anchorX="center"
              anchorY="middle"
            >
              SYLPHY
            </Text>
          </group>

          {/* Front Fog Lamps with Dark Bezels & Chrome Accent */}
          {[0.62, -0.62].map((zPos, idx) => (
            <group key={idx} position={[-0.04, -0.18, zPos]}>
              <mesh material={materials.darkBezel}>
                <boxGeometry args={[0.10, 0.11, 0.24]} />
              </mesh>
              <mesh position={[0.052, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.036, 0.036, 0.026, 18]} />
                <meshStandardMaterial color="#f0f5ff" emissive="#dceaff" emissiveIntensity={2.0} />
              </mesh>
              <mesh position={[0.054, -0.048, 0]} material={materials.chrome}>
                <boxGeometry args={[0.014, 0.014, 0.21]} />
              </mesh>
            </group>
          ))}
        </group>

        {/* Swept-Back Projector Headlights with 6-LED Signature Accent Strip */}
        {[0.62, -0.62].map((zPos, idx) => {
          const sign = zPos > 0 ? 1 : -1;
          return (
            <group key={idx} position={[2.18, 0.64, zPos]} rotation={[0, sign * 0.28, -0.14]}>
              <mesh material={materials.clearSmokedOptics}>
                <boxGeometry args={[0.36, 0.13, 0.26]} />
              </mesh>
              <mesh position={[0.05, 0.015, -sign * 0.02]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.032, 0.032, 0.05, 18]} />
                <meshStandardMaterial color="#ffffff" emissive="#e4efff" emissiveIntensity={2.8} />
              </mesh>
              {[-0.10, -0.055, -0.01, 0.035, 0.08, 0.12].map((xLed, lIdx) => (
                <mesh key={lIdx} position={[xLed, -0.045, sign * 0.07]} material={materials.drlGlow}>
                  <boxGeometry args={[0.026, 0.018, 0.024]} />
                </mesh>
              ))}
            </group>
          );
        })}

        {/* REAR FASCIA (Proud at x = -2.28) */}
        <group position={[-2.26, 0.68, 0]}>
          {/* Body-colored Rear Decklid Spoiler */}
          <mesh position={[0.16, 0.34, 0]} material={materials.carPaint} castShadow>
            <boxGeometry args={[0.18, 0.04, 1.30]} />
          </mesh>
          <mesh position={[0.06, 0.34, 0]} material={materials.tailRedGlow}>
            <boxGeometry args={[0.018, 0.02, 0.34]} />
          </mesh>

          {/* Chrome Trunk Garnish Strip & Nissan Badge */}
          <mesh position={[-0.035, 0.12, 0]} material={materials.chrome}>
            <boxGeometry args={[0.024, 0.032, 0.90]} />
          </mesh>
          <mesh position={[-0.04, 0.18, 0]} rotation={[0, 0, Math.PI / 2]} material={materials.chrome}>
            <cylinderGeometry args={[0.052, 0.052, 0.018, 22]} />
          </mesh>

          {/* Wraparound Red & Clear Taillights */}
          {[0.60, -0.60].map((zPos, idx) => (
            <group key={idx} position={[0.02, 0.11, zPos]}>
              <mesh material={materials.clearSmokedOptics}>
                <boxGeometry args={[0.20, 0.125, 0.36]} />
              </mesh>
              <mesh position={[-0.07, -0.025, 0]} material={materials.tailRedGlow}>
                <boxGeometry args={[0.035, 0.058, 0.32]} />
              </mesh>
              <mesh position={[-0.07, 0.025, 0]} material={materials.tailClear}>
                <boxGeometry args={[0.03, 0.038, 0.22]} />
              </mesh>
            </group>
          ))}

          {/* Clean Rear "SYLPHY" Plate */}
          <group position={[-0.042, -0.02, 0]} rotation={[0, -Math.PI / 2, 0]}>
            <mesh material={materials.plateMat}>
              <boxGeometry args={[0.34, 0.12, 0.016]} />
            </mesh>
            <Text
              position={[0, 0, 0.011]}
              fontSize={0.054}
              color="#141619"
              letterSpacing={0.14}
              anchorX="center"
              anchorY="middle"
            >
              SYLPHY
            </Text>
          </group>

          {/* Lower Sport Rear Skirt & Black Insert + Red Reflectors */}
          <mesh position={[0.04, -0.42, 0]} material={materials.carPaint} receiveShadow>
            <boxGeometry args={[0.20, 0.10, 1.48]} />
          </mesh>
          <mesh position={[-0.065, -0.43, 0]} material={materials.darkBezel}>
            <boxGeometry args={[0.04, 0.065, 0.98]} />
          </mesh>
          {[0.60, -0.60].map((zPos, idx) => (
            <mesh key={idx} position={[-0.065, -0.34, zPos]} material={materials.tailRedGlow}>
              <boxGeometry args={[0.018, 0.024, 0.14]} />
            </mesh>
          ))}
        </group>
      </group>

      {/* 2. CABIN INTERIOR SILHOUETTE */}
      <group ref={cabinRef}>
        <mesh position={[0.56, 0.78, 0]} material={materials.leather}>
          <boxGeometry args={[0.42, 0.24, 1.26]} />
        </mesh>
        <mesh position={[0.46, 0.87, 0.32]} rotation={[0, 0.25, 0]}>
          <boxGeometry args={[0.02, 0.09, 0.24]} />
          <meshStandardMaterial color="#8ab4f8" emissive="#4a7ec7" emissiveIntensity={1.1} />
        </mesh>
        <mesh position={[0.32, 0.85, 0.32]} rotation={[0, Math.PI / 2, 0.28]} material={materials.leather}>
          <torusGeometry args={[0.145, 0.018, 12, 28]} />
        </mesh>
        <mesh position={[0.05, 0.50, 0]} material={materials.leather}>
          <boxGeometry args={[1.18, 0.22, 0.22]} />
        </mesh>
        {[0.32, -0.32].map((zPos, idx) => (
          <group key={idx} position={[-0.10, 0.52, zPos]}>
            <mesh material={materials.leather}>
              <boxGeometry args={[0.46, 0.14, 0.42]} />
            </mesh>
            <mesh position={[-0.20, 0.30, 0]} rotation={[0, 0, 0.22]} material={materials.leather}>
              <boxGeometry args={[0.14, 0.56, 0.40]} />
            </mesh>
          </group>
        ))}
        <mesh position={[-0.92, 0.52, 0]} material={materials.leather}>
          <boxGeometry args={[0.48, 0.16, 1.18]} />
        </mesh>
        <mesh position={[-1.14, 0.82, 0]} rotation={[0, 0, 0.24]} material={materials.leather}>
          <boxGeometry args={[0.14, 0.52, 1.16]} />
        </mesh>
      </group>

      {/* 3. POWERTRAIN: 1.6L Dual-Injector HR16DE & Xtronic CVT */}
      <group ref={engineRef} position={[1.38, 0.52, 0]}>
        <mesh material={materials.alloyEngine} castShadow>
          <boxGeometry args={[0.44, 0.32, 0.40]} />
        </mesh>
        <mesh position={[0, 0.20, 0]}>
          <boxGeometry args={[0.40, 0.075, 0.34]} />
          <meshStandardMaterial color="#1f2228" metalness={0.75} roughness={0.28} />
        </mesh>
        {[-0.12, -0.04, 0.04, 0.12].map((zOff, i) => (
          <mesh key={i} position={[0.15, 0.12, zOff]} rotation={[0, 0, 0.4]} material={materials.chrome}>
            <cylinderGeometry args={[0.022, 0.022, 0.22, 12]} />
          </mesh>
        ))}
        <mesh position={[-0.22, -0.14, -0.12]} rotation={[0, 0, Math.PI / 2]} material={materials.alloyEngine}>
          <cylinderGeometry args={[0.14, 0.17, 0.36, 20]} />
        </mesh>
      </group>

      {/* 4. CHASSIS & FLOORPAN */}
      <group ref={chassisRef}>
        <mesh position={[0, 0.24, 0]} material={materials.darkBezel} receiveShadow>
          <boxGeometry args={[3.95, 0.08, 1.32]} />
        </mesh>
        {[0.42, -0.42].map((zPos, i) => (
          <mesh key={i} position={[0.1, 0.28, zPos]}>
            <boxGeometry args={[4.15, 0.10, 0.09]} />
            <meshStandardMaterial color="#2b2f36" metalness={0.8} roughness={0.35} />
          </mesh>
        ))}
      </group>

      {/* 5. SUSPENSION */}
      <group ref={suspensionRef}>
        {[1.36, -1.36].map((xPos, idx) => (
          <group key={idx} position={[xPos, 0.33, 0]}>
            <mesh rotation={[Math.PI / 2, 0, 0]} material={materials.alloyEngine}>
              <cylinderGeometry args={[0.028, 0.028, 1.50, 12]} />
            </mesh>
            {[0.58, -0.58].map((zPos, j) => (
              <mesh key={j} position={[0, 0.16, zPos]} rotation={[0, 0, xPos > 0 ? 0.15 : -0.15]}>
                <cylinderGeometry args={[0.032, 0.032, 0.34, 12]} />
                <meshStandardMaterial color="#5c636b" metalness={0.75} roughness={0.3} />
              </mesh>
            ))}
          </group>
        ))}
      </group>

      {/* 6. FOUR WHEELS */}
      <group ref={wheelFLRef} position={[1.36, 0.33, 0.82]}>
        {renderWheel('left')}
      </group>
      <group ref={wheelFRRef} position={[1.36, 0.33, -0.82]}>
        {renderWheel('right')}
      </group>
      <group ref={wheelRLRef} position={[-1.36, 0.33, 0.82]}>
        {renderWheel('left')}
      </group>
      <group ref={wheelRRRef} position={[-1.36, 0.33, -0.82]}>
        {renderWheel('right')}
      </group>

      {/* 7. RAZOR-THIN WHITE TECHNICAL ANNOTATIONS */}
      {showAnnotations &&
        TECH_ANNOTATIONS.map((item) => (
          <Html
            key={item.id}
            position={item.position}
            center
            distanceFactor={6}
            zIndexRange={[15, 0]}
          >
            <div className={`annotation-tag annotation-tag--${item.align}`}>
              <div className="annotation-dot" />
              <div className="annotation-line" />
              <div className="annotation-box">
                <div className="annotation-code">{item.code}</div>
                <div className="annotation-title">{item.label}</div>
                <div className="annotation-metric">{item.metric}</div>
                <div className="annotation-detail">{item.detail}</div>
              </div>
            </div>
          </Html>
        ))}
    </group>
  );
}
