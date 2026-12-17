import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { PaintOption, TECH_ANNOTATIONS, WheelOption } from '../../data/sylphyData';
import { scrollState } from '../../state/scrollState';

interface NissanSylphyModelProps {
  paint: PaintOption;
  wheel: WheelOption;
  showAnnotations: boolean;
}

/**
 * Procedural 3D Nissan Sylphy Sedan
 * Coordinate convention:
 *   +X = Front fascia | -X = Rear tail | +Y = Up | +/-Z = Left/Right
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

  // Sculpted fastback body silhouette extruded with smooth bevels
  const bodyGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    // Start at front lower splitter (+X = front)
    shape.moveTo(2.26, 0.22);
    // Front bumper & V-Motion nose
    shape.bezierCurveTo(2.34, 0.34, 2.34, 0.56, 2.22, 0.68);
    // Sculpted hood
    shape.bezierCurveTo(1.88, 0.80, 1.38, 0.88, 0.96, 0.92);
    // Raked A-pillar & fastback roofline
    shape.bezierCurveTo(0.62, 1.18, 0.24, 1.40, -0.22, 1.42);
    // Sweeping C-pillar & trunk deck
    shape.bezierCurveTo(-0.78, 1.42, -1.28, 1.20, -1.78, 1.00);
    // Integrated ducktail spoiler & rear fascia
    shape.bezierCurveTo(-2.12, 0.96, -2.26, 0.86, -2.28, 0.66);
    shape.bezierCurveTo(-2.30, 0.44, -2.24, 0.26, -2.14, 0.22);

    // Rear wheel arch cutout (center x = -1.36)
    shape.lineTo(-1.74, 0.22);
    shape.absarc(-1.36, 0.33, 0.38, Math.PI, 0, true);
    // Rocker panel / side skirt
    shape.lineTo(0.98, 0.21);
    // Front wheel arch cutout (center x = +1.36)
    shape.absarc(1.36, 0.33, 0.38, Math.PI, 0, true);
    shape.lineTo(2.26, 0.22);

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

  // Greenhouse / Window glass silhouette
  const glassGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0.92, 0.93);
    shape.bezierCurveTo(0.60, 1.16, 0.22, 1.37, -0.22, 1.38);
    shape.bezierCurveTo(-0.76, 1.38, -1.22, 1.18, -1.66, 1.00);
    shape.lineTo(-1.50, 0.92);
    shape.lineTo(0.86, 0.91);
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

  // Materials
  const materials = useMemo(() => {
    const carPaint = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(paint.hex),
      metalness: paint.metallic,
      roughness: paint.roughness,
      clearcoat: paint.clearcoat,
      clearcoatRoughness: 0.05,
      envMapIntensity: 1.6,
    });

    const chrome = new THREE.MeshStandardMaterial({
      color: '#dfe3e8',
      metalness: 0.96,
      roughness: 0.12,
      envMapIntensity: 1.8,
    });

    const darkTrim = new THREE.MeshStandardMaterial({
      color: '#111215',
      metalness: 0.45,
      roughness: 0.42,
    });

    const smokedGlass = new THREE.MeshPhysicalMaterial({
      color: '#0c0e12',
      metalness: 0.1,
      roughness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      transmission: 0.38,
      transparent: true,
      opacity: 0.88,
      ior: 1.52,
    });

    const headlightLens = new THREE.MeshPhysicalMaterial({
      color: '#1c2026',
      metalness: 0.1,
      roughness: 0.06,
      transmission: 0.72,
      transparent: true,
      opacity: 0.82,
      ior: 1.5,
      clearcoat: 1.0,
    });

    const drlGlow = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      emissive: '#f4f6ff',
      emissiveIntensity: 3.4,
      toneMapped: false,
    });

    const tailGlow = new THREE.MeshStandardMaterial({
      color: '#ff1e2d',
      emissive: '#e01222',
      emissiveIntensity: 2.8,
      toneMapped: false,
    });

    const rubber = new THREE.MeshStandardMaterial({
      color: '#141517',
      metalness: 0.05,
      roughness: 0.88,
    });

    const leather = new THREE.MeshStandardMaterial({
      color: '#1b1d21',
      metalness: 0.08,
      roughness: 0.62,
    });

    const alloyEngine = new THREE.MeshStandardMaterial({
      color: '#8f969e',
      metalness: 0.88,
      roughness: 0.28,
    });

    return {
      carPaint,
      chrome,
      darkTrim,
      smokedGlass,
      headlightLens,
      drlGlow,
      tailGlow,
      rubber,
      leather,
      alloyEngine,
    };
  }, [paint]);

  // Smoothly animate exploded-view separation and subtle wheel rotation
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
    const spokeCount = wheel.spokeStyle === 'multispoke' ? 10 : wheel.spokeStyle === 'forged' ? 5 : 7;
    const isLeft = side === 'left';
    return (
      <group rotation={[0, isLeft ? 0 : Math.PI, 0]}>
        {/* Matte dark rubber tire */}
        <mesh rotation={[Math.PI / 2, 0, 0]} material={materials.rubber} castShadow receiveShadow>
          <cylinderGeometry args={[0.33, 0.33, 0.23, 40]} />
        </mesh>
        {/* Tire shoulder bevel */}
        <mesh rotation={[0, 0, 0]} position={[0, 0, 0.11]} material={materials.rubber}>
          <torusGeometry args={[0.27, 0.055, 16, 40]} />
        </mesh>
        <mesh rotation={[0, 0, 0]} position={[0, 0, -0.11]} material={materials.rubber}>
          <torusGeometry args={[0.27, 0.055, 16, 40]} />
        </mesh>

        {/* Ventilated brake disc & caliper */}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.02]}>
          <cylinderGeometry args={[0.175, 0.175, 0.025, 32]} />
          <meshStandardMaterial color="#6e757d" metalness={0.9} roughness={0.28} />
        </mesh>
        <mesh position={[-0.08, 0.08, 0.03]}>
          <boxGeometry args={[0.09, 0.11, 0.05]} />
          <meshStandardMaterial color="#8e1b22" metalness={0.6} roughness={0.3} />
        </mesh>

        {/* Alloy outer barrel & center hub */}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.04]}>
          <cylinderGeometry args={[0.225, 0.225, 0.14, 36, 1, true]} />
          <meshStandardMaterial color={wheel.accentColor} metalness={0.85} roughness={0.25} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, 0, 0.105]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.055, 0.06, 0.03, 24]} />
          <meshStandardMaterial color={wheel.rimColor} metalness={0.94} roughness={0.14} />
        </mesh>

        {/* Dynamic Spokes */}
        {Array.from({ length: spokeCount }).map((_, idx) => {
          const angle = (idx / spokeCount) * Math.PI * 2;
          const twist = wheel.spokeStyle === 'turbine' ? 0.24 : 0;
          return (
            <group key={idx} rotation={[0, 0, angle]}>
              <mesh position={[0, 0.125, 0.095]} rotation={[0, 0, twist]}>
                <boxGeometry
                  args={[
                    wheel.spokeStyle === 'forged' ? 0.042 : 0.022,
                    0.18,
                    0.022,
                  ]}
                />
                <meshStandardMaterial
                  color={wheel.rimColor}
                  metalness={0.94}
                  roughness={0.16}
                />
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
        {/* Main sculpted fastback body */}
        <mesh geometry={bodyGeometry} material={materials.carPaint} castShadow receiveShadow />

        {/* Acoustic tinted greenhouse */}
        <mesh geometry={glassGeometry} material={materials.smokedGlass} />

        {/* Brushed chrome window arch trim (Left & Right) */}
        {[0.72, -0.72].map((zPos, i) => (
          <mesh key={i} position={[-0.25, 1.38, zPos]} rotation={[0, 0, -0.06]} material={materials.chrome}>
            <boxGeometry args={[1.45, 0.018, 0.02]} />
          </mesh>
        ))}

        {/* Side character crease & lower aero skirts */}
        {[0.89, -0.89].map((zPos, i) => (
          <group key={i}>
            <mesh position={[0, 0.21, zPos * 0.96]} material={materials.darkTrim}>
              <boxGeometry args={[2.05, 0.06, 0.06]} />
            </mesh>
            {/* Flush door handles */}
            <mesh position={[0.18, 0.80, zPos]} material={materials.chrome}>
              <boxGeometry args={[0.18, 0.026, 0.02]} />
            </mesh>
            <mesh position={[-0.65, 0.82, zPos]} material={materials.chrome}>
              <boxGeometry args={[0.17, 0.026, 0.02]} />
            </mesh>
            {/* Aerodynamic side mirrors */}
            <group position={[0.68, 0.96, zPos * 1.06]}>
              <mesh material={materials.carPaint} castShadow>
                <boxGeometry args={[0.18, 0.085, 0.14]} />
              </mesh>
              <mesh position={[0.04, 0, zPos > 0 ? 0.072 : -0.072]} material={materials.drlGlow}>
                <boxGeometry args={[0.10, 0.012, 0.008]} />
              </mesh>
            </group>
          </group>
        ))}

        {/* FRONT FASCIA: V-Motion Grille & Boomerang LED Headlights */}
        <group position={[2.28, 0.48, 0]}>
          {/* Dark honeycomb grille core */}
          <mesh position={[0.02, -0.02, 0]} material={materials.darkTrim}>
            <boxGeometry args={[0.06, 0.26, 0.82]} />
          </mesh>
          {/* Brushed Chrome V-Motion Bezel */}
          <mesh position={[0.045, -0.04, 0.34]} rotation={[0.38, 0, 0]} material={materials.chrome}>
            <boxGeometry args={[0.03, 0.32, 0.032]} />
          </mesh>
          <mesh position={[0.045, -0.04, -0.34]} rotation={[-0.38, 0, 0]} material={materials.chrome}>
            <boxGeometry args={[0.03, 0.32, 0.032]} />
          </mesh>
          <mesh position={[0.045, -0.17, 0]} material={materials.chrome}>
            <boxGeometry args={[0.03, 0.03, 0.56]} />
          </mesh>
          {/* Nissan emblem badge */}
          <mesh position={[0.055, 0.02, 0]} rotation={[0, 0, Math.PI / 2]} material={materials.chrome}>
            <cylinderGeometry args={[0.065, 0.065, 0.018, 24]} />
          </mesh>
          {/* Front lower aero splitter */}
          <mesh position={[-0.02, -0.26, 0]} material={materials.darkTrim}>
            <boxGeometry args={[0.24, 0.035, 1.62]} />
          </mesh>
        </group>

        {/* Boomerang LED Headlights (Left & Right) */}
        {[0.64, -0.64].map((zPos, idx) => {
          const sign = zPos > 0 ? 1 : -1;
          return (
            <group key={idx} position={[2.16, 0.63, zPos]} rotation={[0, sign * 0.22, -0.15]}>
              {/* Smoked outer polycarbonate housing */}
              <mesh material={materials.headlightLens}>
                <boxGeometry args={[0.32, 0.11, 0.26]} />
              </mesh>
              {/* Crisp Boomerang DRL strip */}
              <mesh position={[0.04, -0.028, sign * 0.04]} material={materials.drlGlow}>
                <boxGeometry args={[0.26, 0.014, 0.022]} />
              </mesh>
              <mesh position={[-0.09, 0.01, sign * 0.08]} rotation={[0, 0, 0.65]} material={materials.drlGlow}>
                <boxGeometry args={[0.14, 0.014, 0.022]} />
              </mesh>
              {/* Twin LED projector optics */}
              <mesh position={[0.05, 0.008, -sign * 0.03]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.024, 0.024, 0.04, 16]} />
                <meshStandardMaterial color="#e8f1ff" emissive="#c8dcff" emissiveIntensity={2.2} />
              </mesh>
              <mesh position={[0.01, 0.008, sign * 0.02]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.022, 0.022, 0.04, 16]} />
                <meshStandardMaterial color="#e8f1ff" emissive="#c8dcff" emissiveIntensity={2.0} />
              </mesh>
            </group>
          );
        })}

        {/* REAR FASCIA: LED Tail Lights, Diffuser & Dual Exhaust */}
        <group position={[-2.24, 0.68, 0]}>
          {[0.62, -0.62].map((zPos, idx) => (
            <group key={idx} position={[0, 0, zPos]}>
              <mesh material={materials.headlightLens}>
                <boxGeometry args={[0.14, 0.09, 0.34]} />
              </mesh>
              <mesh position={[-0.05, 0, 0]} material={materials.tailGlow}>
                <boxGeometry args={[0.02, 0.025, 0.28]} />
              </mesh>
            </group>
          ))}
          {/* Rear diffuser */}
          <mesh position={[0.04, -0.44, 0]} material={materials.darkTrim}>
            <boxGeometry args={[0.24, 0.09, 1.48]} />
          </mesh>
          {/* Dual chrome exhaust finishers */}
          {[0.52, -0.52].map((zPos, idx) => (
            <mesh key={idx} position={[-0.05, -0.44, zPos]} rotation={[0, 0, Math.PI / 2]} material={materials.chrome}>
              <cylinderGeometry args={[0.042, 0.042, 0.14, 20]} />
            </mesh>
          ))}
        </group>
      </group>

      {/* 2. CABIN INTERIOR SILHOUETTE GROUP */}
      <group ref={cabinRef}>
        {/* Dashboard cowl */}
        <mesh position={[0.56, 0.78, 0]} material={materials.leather}>
          <boxGeometry args={[0.42, 0.24, 1.32]} />
        </mesh>
        {/* Digital instrument cluster glow */}
        <mesh position={[0.46, 0.87, 0.34]} rotation={[0, 0.25, 0]}>
          <boxGeometry args={[0.02, 0.09, 0.24]} />
          <meshStandardMaterial color="#8ab4f8" emissive="#4a7ec7" emissiveIntensity={1.2} />
        </mesh>
        {/* D-shaped steering wheel */}
        <mesh position={[0.32, 0.85, 0.34]} rotation={[0, Math.PI / 2, 0.28]} material={materials.leather}>
          <torusGeometry args={[0.145, 0.018, 12, 28]} />
        </mesh>
        {/* Center console */}
        <mesh position={[0.05, 0.50, 0]} material={materials.leather}>
          <boxGeometry args={[1.18, 0.22, 0.22]} />
        </mesh>
        {/* Front & Rear Zero-Gravity Leather Seats */}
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
        {/* Rear bench */}
        <mesh position={[-0.92, 0.52, 0]} material={materials.leather}>
          <boxGeometry args={[0.48, 0.16, 1.24]} />
        </mesh>
        <mesh position={[-1.14, 0.82, 0]} rotation={[0, 0, 0.24]} material={materials.leather}>
          <boxGeometry args={[0.14, 0.52, 1.22]} />
        </mesh>
      </group>

      {/* 3. POWERTRAIN / 1.6L DIG TURBO & XTRONIC CVT */}
      <group ref={engineRef} position={[1.38, 0.52, 0]}>
        {/* Engine block */}
        <mesh material={materials.alloyEngine} castShadow>
          <boxGeometry args={[0.46, 0.34, 0.42]} />
        </mesh>
        {/* Valve cover (anodized dark titanium) */}
        <mesh position={[0, 0.21, 0]}>
          <boxGeometry args={[0.42, 0.08, 0.34]} />
          <meshStandardMaterial color="#1f2228" metalness={0.75} roughness={0.28} />
        </mesh>
        {/* 4-runner intake manifold */}
        {[-0.12, -0.04, 0.04, 0.12].map((zOff, i) => (
          <mesh key={i} position={[0.16, 0.12, zOff]} rotation={[0, 0, 0.4]} material={materials.chrome}>
            <cylinderGeometry args={[0.024, 0.024, 0.24, 12]} />
          </mesh>
        ))}
        {/* Twin-scroll turbocharger housing */}
        <mesh position={[-0.18, 0.06, 0.24]} rotation={[Math.PI / 2, 0, 0]} material={materials.chrome}>
          <torusGeometry args={[0.075, 0.032, 12, 24]} />
        </mesh>
        {/* Xtronic CVT Transaxle */}
        <mesh position={[-0.22, -0.14, -0.12]} rotation={[0, 0, Math.PI / 2]} material={materials.alloyEngine}>
          <cylinderGeometry args={[0.14, 0.17, 0.36, 20]} />
        </mesh>
      </group>

      {/* 4. CHASSIS & FLOORPAN */}
      <group ref={chassisRef}>
        <mesh position={[0, 0.24, 0]} material={materials.darkTrim} receiveShadow>
          <boxGeometry args={[3.95, 0.08, 1.38]} />
        </mesh>
        {/* Longitudinal frame rails */}
        {[0.44, -0.44].map((zPos, i) => (
          <mesh key={i} position={[0.1, 0.28, zPos]}>
            <boxGeometry args={[4.15, 0.10, 0.09]} />
            <meshStandardMaterial color="#2b2f36" metalness={0.8} roughness={0.35} />
          </mesh>
        ))}
      </group>

      {/* 5. SUSPENSION ARCHITECTURE */}
      <group ref={suspensionRef}>
        {/* Front & Rear Axles & Control Arms */}
        {[1.36, -1.36].map((xPos, idx) => (
          <group key={idx} position={[xPos, 0.33, 0]}>
            <mesh rotation={[Math.PI / 2, 0, 0]} material={materials.alloyEngine}>
              <cylinderGeometry args={[0.028, 0.028, 1.56, 12]} />
            </mesh>
            {[0.62, -0.62].map((zPos, j) => (
              <mesh key={j} position={[0, 0.16, zPos]} rotation={[0, 0, xPos > 0 ? 0.15 : -0.15]}>
                <cylinderGeometry args={[0.032, 0.032, 0.34, 12]} />
                <meshStandardMaterial color="#8e1b22" metalness={0.7} roughness={0.3} />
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

      {/* 7. TECHNICAL ANNOTATIONS (Visible during Exploded / Telemetry Chapters) */}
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
