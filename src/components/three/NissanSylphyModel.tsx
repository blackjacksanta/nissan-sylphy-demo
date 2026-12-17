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
 * Matched to B17 front three-quarter & rear reference photos:
 * - Trapezoidal chrome grille w/ horizontal slats & Nissan badge
 * - Swept-back projector headlights w/ 6-LED signature accent strip
 * - Front fog lamps w/ dark bezels
 * - Aerodynamic body-colored side skirts & rear decklid spoiler w/ stop lamp
 * - Wraparound red/clear taillights & chrome trunk garnish
 * - Clean "SYLPHY" front & rear plates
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

  // Sculpted B17 sedan side profile
  const bodyGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(2.26, 0.21);
    shape.bezierCurveTo(2.33, 0.34, 2.33, 0.54, 2.20, 0.67);
    shape.bezierCurveTo(1.86, 0.79, 1.38, 0.88, 0.96, 0.93);
    shape.bezierCurveTo(0.60, 1.20, 0.22, 1.41, -0.22, 1.43);
    shape.bezierCurveTo(-0.76, 1.43, -1.26, 1.22, -1.78, 1.02);
    shape.bezierCurveTo(-2.10, 0.98, -2.24, 0.88, -2.26, 0.68);
    shape.bezierCurveTo(-2.28, 0.44, -2.22, 0.25, -2.12, 0.21);

    // Rear wheel arch cutout
    shape.lineTo(-1.74, 0.21);
    shape.absarc(-1.36, 0.33, 0.38, Math.PI, 0, true);
    // Rocker panel
    shape.lineTo(0.98, 0.20);
    // Front wheel arch cutout
    shape.absarc(1.36, 0.33, 0.38, Math.PI, 0, true);
    shape.lineTo(2.26, 0.21);

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 1.56,
      bevelEnabled: true,
      bevelSegments: 10,
      steps: 2,
      bevelSize: 0.11,
      bevelThickness: 0.14,
      curveSegments: 36,
    });
    geo.translate(0, 0, -0.78);
    geo.computeVertexNormals();
    return geo;
  }, []);

  // Greenhouse / window glass silhouette
  const glassGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0.92, 0.94);
    shape.bezierCurveTo(0.58, 1.18, 0.20, 1.38, -0.22, 1.39);
    shape.bezierCurveTo(-0.74, 1.39, -1.20, 1.19, -1.66, 1.02);
    shape.lineTo(-1.50, 0.93);
    shape.lineTo(0.86, 0.92);
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 1.32,
      bevelEnabled: true,
      bevelSegments: 6,
      bevelSize: 0.06,
      bevelThickness: 0.09,
      curveSegments: 28,
    });
    geo.translate(0, 0, -0.66);
    geo.computeVertexNormals();
    return geo;
  }, []);

  const materials = useMemo(() => {
    const carPaint = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(paint.hex),
      metalness: paint.metallic,
      roughness: paint.roughness,
      clearcoat: paint.clearcoat,
      clearcoatRoughness: 0.05,
      envMapIntensity: 1.65,
    });

    const chrome = new THREE.MeshStandardMaterial({
      color: '#e5e8ec',
      metalness: 0.96,
      roughness: 0.11,
      envMapIntensity: 1.9,
    });

    const darkBezel = new THREE.MeshStandardMaterial({
      color: '#121417',
      metalness: 0.4,
      roughness: 0.48,
    });

    const smokedGlass = new THREE.MeshPhysicalMaterial({
      color: '#0c0e12',
      metalness: 0.1,
      roughness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      transmission: 0.36,
      transparent: true,
      opacity: 0.88,
      ior: 1.52,
    });

    const clearSmokedOptics = new THREE.MeshPhysicalMaterial({
      color: '#d8dee6',
      metalness: 0.08,
      roughness: 0.05,
      transmission: 0.78,
      transparent: true,
      opacity: 0.86,
      ior: 1.5,
      clearcoat: 1.0,
    });

    const drlGlow = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      emissive: '#f7f9ff',
      emissiveIntensity: 3.6,
      toneMapped: false,
    });

    const tailRedGlow = new THREE.MeshStandardMaterial({
      color: '#d91624',
      emissive: '#c8101e',
      emissiveIntensity: 2.4,
      toneMapped: false,
    });

    const tailClear = new THREE.MeshStandardMaterial({
      color: '#dce0e6',
      metalness: 0.45,
      roughness: 0.18,
    });

    const rubber = new THREE.MeshStandardMaterial({
      color: '#141517',
      metalness: 0.05,
      roughness: 0.88,
    });

    const leather = new THREE.MeshStandardMaterial({
      color: '#1a1c20',
      metalness: 0.08,
      roughness: 0.62,
    });

    const alloyEngine = new THREE.MeshStandardMaterial({
      color: '#8f969e',
      metalness: 0.88,
      roughness: 0.28,
    });

    const plateMat = new THREE.MeshStandardMaterial({
      color: '#dcdfe3',
      metalness: 0.35,
      roughness: 0.32,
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
    if (wheelFLRef.current) wheelFLRef.current.position.z = THREE.MathUtils.lerp(wheelFLRef.current.position.z, 0.83 + wheelOut, damp);
    if (wheelFRRef.current) wheelFRRef.current.position.z = THREE.MathUtils.lerp(wheelFRRef.current.position.z, -0.83 - wheelOut, damp);
    if (wheelRLRef.current) wheelRLRef.current.position.z = THREE.MathUtils.lerp(wheelRLRef.current.position.z, 0.83 + wheelOut, damp);
    if (wheelRRRef.current) wheelRRRef.current.position.z = THREE.MathUtils.lerp(wheelRRRef.current.position.z, -0.83 - wheelOut, damp);
  });

  const renderWheel = (side: 'left' | 'right') => {
    const isLeft = side === 'left';
    const pairCount = wheel.spokeStyle === 'gunmetal' ? 5 : wheel.spokeStyle === 'multispoke' ? 10 : 7;

    return (
      <group rotation={[0, isLeft ? 0 : Math.PI, 0]}>
        {/* Matte dark rubber tire */}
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
          <meshStandardMaterial color="#707780" metalness={0.9} roughness={0.28} />
        </mesh>
        <mesh position={[-0.08, 0.08, 0.03]}>
          <boxGeometry args={[0.085, 0.10, 0.045]} />
          <meshStandardMaterial color="#2a2d33" metalness={0.6} roughness={0.35} />
        </mesh>

        {/* Alloy outer barrel & center hub */}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.04]}>
          <cylinderGeometry args={[0.228, 0.228, 0.14, 36, 1, true]} />
          <meshStandardMaterial color={wheel.accentColor} metalness={0.85} roughness={0.25} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, 0, 0.106]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.056, 0.06, 0.03, 24]} />
          <meshStandardMaterial color={wheel.rimColor} metalness={0.92} roughness={0.18} />
        </mesh>

        {/* Spokes: Twin-spoke gunmetal B17 style or Turbine/Multispoke */}
        {Array.from({ length: pairCount }).map((_, idx) => {
          const angle = (idx / pairCount) * Math.PI * 2;
          if (wheel.spokeStyle === 'gunmetal') {
            return (
              <group key={idx} rotation={[0, 0, angle]}>
                <mesh position={[0.025, 0.13, 0.098]} rotation={[0, 0, -0.14]}>
                  <boxGeometry args={[0.022, 0.18, 0.022]} />
                  <meshStandardMaterial color={wheel.rimColor} metalness={0.9} roughness={0.2} />
                </mesh>
                <mesh position={[-0.025, 0.13, 0.098]} rotation={[0, 0, 0.14]}>
                  <boxGeometry args={[0.022, 0.18, 0.022]} />
                  <meshStandardMaterial color={wheel.rimColor} metalness={0.9} roughness={0.2} />
                </mesh>
              </group>
            );
          }

          const twist = wheel.spokeStyle === 'turbine' ? 0.24 : 0;
          return (
            <group key={idx} rotation={[0, 0, angle]}>
              <mesh position={[0, 0.128, 0.098]} rotation={[0, 0, twist]}>
                <boxGeometry args={[0.022, 0.18, 0.022]} />
                <meshStandardMaterial color={wheel.rimColor} metalness={0.94} roughness={0.16} />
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
        {[0.72, -0.72].map((zPos, i) => (
          <mesh key={i} position={[-0.25, 1.39, zPos]} rotation={[0, 0, -0.05]} material={materials.chrome}>
            <boxGeometry args={[1.48, 0.018, 0.02]} />
          </mesh>
        ))}

        {/* Aerodynamic body-colored side skirts & chrome handles */}
        {[0.90, -0.90].map((zPos, i) => (
          <group key={i}>
            {/* Body-colored aero side skirt */}
            <mesh position={[-0.18, 0.19, zPos * 0.96]} material={materials.carPaint} castShadow>
              <boxGeometry args={[1.98, 0.075, 0.075]} />
            </mesh>
            {/* Chrome door handles */}
            <mesh position={[0.18, 0.81, zPos]} material={materials.chrome}>
              <boxGeometry args={[0.18, 0.026, 0.022]} />
            </mesh>
            <mesh position={[-0.64, 0.83, zPos]} material={materials.chrome}>
              <boxGeometry args={[0.17, 0.026, 0.022]} />
            </mesh>
            {/* Side mirrors w/ LED turn signal */}
            <group position={[0.68, 0.96, zPos * 1.05]}>
              <mesh material={materials.carPaint} castShadow>
                <boxGeometry args={[0.18, 0.085, 0.14]} />
              </mesh>
              <mesh position={[0.04, 0, zPos > 0 ? 0.072 : -0.072]} material={materials.drlGlow}>
                <boxGeometry args={[0.10, 0.012, 0.008]} />
              </mesh>
            </group>
          </group>
        ))}

        {/* FRONT FASCIA (B17 Reference): Trapezoidal Chrome Grille, Fog Lamps & SYLPHY Plate */}
        <group position={[2.27, 0.48, 0]}>
          {/* Trapezoidal dark slatted grille core */}
          <mesh position={[0.02, 0.02, 0]} material={materials.darkBezel}>
            <boxGeometry args={[0.05, 0.25, 0.78]} />
          </mesh>
          {/* Horizontal chrome-tipped slats */}
          {[0.08, 0.02, -0.04].map((yOff, i) => (
            <mesh key={i} position={[0.048, yOff, 0]} material={materials.chrome}>
              <boxGeometry args={[0.015, 0.014, 0.70 - i * 0.05]} />
            </mesh>
          ))}
          {/* Trapezoidal Chrome Grille Surround */}
          <mesh position={[0.05, 0.145, 0]} material={materials.chrome}>
            <boxGeometry args={[0.024, 0.026, 0.82]} />
          </mesh>
          <mesh position={[0.05, -0.105, 0]} material={materials.chrome}>
            <boxGeometry args={[0.024, 0.026, 0.62]} />
          </mesh>
          <mesh position={[0.05, 0.02, 0.36]} rotation={[0.32, 0, 0]} material={materials.chrome}>
            <boxGeometry args={[0.024, 0.27, 0.028]} />
          </mesh>
          <mesh position={[0.05, 0.02, -0.36]} rotation={[-0.32, 0, 0]} material={materials.chrome}>
            <boxGeometry args={[0.024, 0.27, 0.028]} />
          </mesh>
          {/* Centered Nissan Badge */}
          <mesh position={[0.062, 0.02, 0]} rotation={[0, 0, Math.PI / 2]} material={materials.chrome}>
            <cylinderGeometry args={[0.062, 0.062, 0.018, 24]} />
          </mesh>

          {/* Lower Black Grille Intake */}
          <mesh position={[0.01, -0.22, 0]} material={materials.darkBezel}>
            <boxGeometry args={[0.06, 0.13, 0.86]} />
          </mesh>

          {/* Clean Front "SYLPHY" Plate */}
          <group position={[0.055, -0.16, 0]} rotation={[0, Math.PI / 2, 0]}>
            <mesh material={materials.plateMat}>
              <boxGeometry args={[0.34, 0.11, 0.014]} />
            </mesh>
            <Text
              position={[0, 0, 0.01]}
              fontSize={0.052}
              color="#141619"
              letterSpacing={0.14}
              anchorX="center"
              anchorY="middle"
            >
              SYLPHY
            </Text>
          </group>

          {/* Front Fog Lamps with Dark Bezels & Chrome Accent */}
          {[0.66, -0.66].map((zPos, idx) => (
            <group key={idx} position={[-0.04, -0.19, zPos]}>
              <mesh material={materials.darkBezel}>
                <boxGeometry args={[0.09, 0.11, 0.24]} />
              </mesh>
              <mesh position={[0.045, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.036, 0.036, 0.025, 18]} />
                <meshStandardMaterial color="#e8eef5" emissive="#d8e6ff" emissiveIntensity={1.6} />
              </mesh>
              <mesh position={[0.046, -0.048, 0]} material={materials.chrome}>
                <boxGeometry args={[0.012, 0.014, 0.21]} />
              </mesh>
            </group>
          ))}
        </group>

        {/* Swept-Back Projector Headlights with 6-LED Signature Accent Strip */}
        {[0.64, -0.64].map((zPos, idx) => {
          const sign = zPos > 0 ? 1 : -1;
          return (
            <group key={idx} position={[2.14, 0.63, zPos]} rotation={[0, sign * 0.24, -0.14]}>
              <mesh material={materials.clearSmokedOptics}>
                <boxGeometry args={[0.34, 0.12, 0.26]} />
              </mesh>
              {/* Main projector + halogen reflector */}
              <mesh position={[0.04, 0.015, -sign * 0.02]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.03, 0.03, 0.04, 18]} />
                <meshStandardMaterial color="#f5f8ff" emissive="#dceaff" emissiveIntensity={2.5} />
              </mesh>
              {/* 6-LED Signature Accent Strip along bottom edge (matching nissan.jpg) */}
              {[-0.10, -0.055, -0.01, 0.035, 0.08, 0.12].map((xLed, lIdx) => (
                <mesh key={lIdx} position={[xLed, -0.042, sign * 0.05]} material={materials.drlGlow}>
                  <boxGeometry args={[0.024, 0.015, 0.022]} />
                </mesh>
              ))}
            </group>
          );
        })}

        {/* REAR FASCIA (B17 Reference): Spoiler w/ Stop Lamp, Wraparound Taillights, Chrome Garnish & SYLPHY Plate */}
        <group position={[-2.23, 0.68, 0]}>
          {/* Body-colored Rear Decklid Spoiler */}
          <mesh position={[0.14, 0.33, 0]} material={materials.carPaint} castShadow>
            <boxGeometry args={[0.18, 0.038, 1.34]} />
          </mesh>
          {/* Integrated Red LED High-Mount Stop Lamp */}
          <mesh position={[0.045, 0.33, 0]} material={materials.tailRedGlow}>
            <boxGeometry args={[0.016, 0.018, 0.34]} />
          </mesh>

          {/* Chrome Trunk Garnish Strip */}
          <mesh position={[-0.025, 0.12, 0]} material={materials.chrome}>
            <boxGeometry args={[0.022, 0.032, 0.92]} />
          </mesh>
          {/* Rear Nissan Badge */}
          <mesh position={[-0.03, 0.18, 0]} rotation={[0, 0, Math.PI / 2]} material={materials.chrome}>
            <cylinderGeometry args={[0.052, 0.052, 0.016, 22]} />
          </mesh>

          {/* Wraparound Red & Clear Taillights */}
          {[0.61, -0.61].map((zPos, idx) => (
            <group key={idx} position={[0.02, 0.11, zPos]}>
              {/* Clear smoked outer lens */}
              <mesh material={materials.clearSmokedOptics}>
                <boxGeometry args={[0.18, 0.12, 0.38]} />
              </mesh>
              {/* Lower red LED wraparound section */}
              <mesh position={[-0.06, -0.025, 0]} material={materials.tailRedGlow}>
                <boxGeometry args={[0.03, 0.055, 0.34]} />
              </mesh>
              {/* Upper clear reverse lens */}
              <mesh position={[-0.06, 0.025, 0]} material={materials.tailClear}>
                <boxGeometry args={[0.025, 0.035, 0.24]} />
              </mesh>
            </group>
          ))}

          {/* Clean Rear "SYLPHY" License Plate */}
          <group position={[-0.032, -0.02, 0]} rotation={[0, -Math.PI / 2, 0]}>
            <mesh material={materials.plateMat}>
              <boxGeometry args={[0.34, 0.12, 0.014]} />
            </mesh>
            <Text
              position={[0, 0, 0.01]}
              fontSize={0.052}
              color="#141619"
              letterSpacing={0.14}
              anchorX="center"
              anchorY="middle"
            >
              SYLPHY
            </Text>
          </group>

          {/* Lower Sport Rear Skirt & Black Center Insert + Red Reflectors */}
          <mesh position={[0.03, -0.42, 0]} material={materials.carPaint} receiveShadow>
            <boxGeometry args={[0.20, 0.10, 1.58]} />
          </mesh>
          <mesh position={[-0.06, -0.43, 0]} material={materials.darkBezel}>
            <boxGeometry args={[0.04, 0.065, 1.02]} />
          </mesh>
          {[0.64, -0.64].map((zPos, idx) => (
            <mesh key={idx} position={[-0.06, -0.34, zPos]} material={materials.tailRedGlow}>
              <boxGeometry args={[0.015, 0.022, 0.14]} />
            </mesh>
          ))}
        </group>
      </group>

      {/* 2. CABIN INTERIOR SILHOUETTE */}
      <group ref={cabinRef}>
        <mesh position={[0.56, 0.78, 0]} material={materials.leather}>
          <boxGeometry args={[0.42, 0.24, 1.32]} />
        </mesh>
        <mesh position={[0.46, 0.87, 0.34]} rotation={[0, 0.25, 0]}>
          <boxGeometry args={[0.02, 0.09, 0.24]} />
          <meshStandardMaterial color="#8ab4f8" emissive="#4a7ec7" emissiveIntensity={1.1} />
        </mesh>
        <mesh position={[0.32, 0.85, 0.34]} rotation={[0, Math.PI / 2, 0.28]} material={materials.leather}>
          <torusGeometry args={[0.145, 0.018, 12, 28]} />
        </mesh>
        <mesh position={[0.05, 0.50, 0]} material={materials.leather}>
          <boxGeometry args={[1.18, 0.22, 0.22]} />
        </mesh>
        {[0.34, -0.34].map((zPos, idx) => (
          <group key={idx} position={[-0.10, 0.52, zPos]}>
            <mesh material={materials.leather}>
              <boxGeometry args={[0.46, 0.14, 0.44]} />
            </mesh>
            <mesh position={[-0.20, 0.30, 0]} rotation={[0, 0, 0.22]} material={materials.leather}>
              <boxGeometry args={[0.14, 0.56, 0.42]} />
            </mesh>
          </group>
        ))}
        <mesh position={[-0.92, 0.52, 0]} material={materials.leather}>
          <boxGeometry args={[0.48, 0.16, 1.24]} />
        </mesh>
        <mesh position={[-1.14, 0.82, 0]} rotation={[0, 0, 0.24]} material={materials.leather}>
          <boxGeometry args={[0.14, 0.52, 1.22]} />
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
          <boxGeometry args={[3.95, 0.08, 1.38]} />
        </mesh>
        {[0.44, -0.44].map((zPos, i) => (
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
              <cylinderGeometry args={[0.028, 0.028, 1.56, 12]} />
            </mesh>
            {[0.62, -0.62].map((zPos, j) => (
              <mesh key={j} position={[0, 0.16, zPos]} rotation={[0, 0, xPos > 0 ? 0.15 : -0.15]}>
                <cylinderGeometry args={[0.032, 0.032, 0.34, 12]} />
                <meshStandardMaterial color="#5c636b" metalness={0.75} roughness={0.3} />
              </mesh>
            ))}
          </group>
        ))}
      </group>

      {/* 6. FOUR WHEELS */}
      <group ref={wheelFLRef} position={[1.36, 0.33, 0.83]}>
        {renderWheel('left')}
      </group>
      <group ref={wheelFRRef} position={[1.36, 0.33, -0.83]}>
        {renderWheel('right')}
      </group>
      <group ref={wheelRLRef} position={[-1.36, 0.33, 0.83]}>
        {renderWheel('left')}
      </group>
      <group ref={wheelRRRef} position={[-1.36, 0.33, -0.83]}>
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
