import React, { Component, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Line, OrbitControls, Stars } from '@react-three/drei';
import * as THREE from 'three';

function supportsWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function latLngToVec3(lat, lng, radius = 1.63) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return [
    -(radius * Math.sin(phi) * Math.cos(theta)),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  ];
}

// Simplified stylized silhouette of India for 3D orbital highlight (non-authoritative visual graphic)
const INDIA_OUTLINE_COORDS = [
  [35.5, 74.5],
  [34.5, 77.5],
  [32.2, 78.5],
  [30.5, 80.2],
  [28.5, 84.5],
  [27.5, 88.8],
  [28.2, 95.5],
  [26.5, 95.2],
  [23.8, 93.1],
  [22.0, 91.5],
  [22.4, 89.0],
  [21.5, 87.2],
  [19.5, 85.2],
  [16.5, 81.8],
  [13.1, 80.3],
  [9.2, 79.3],
  [8.1, 77.5],
  [11.2, 75.7],
  [15.4, 73.8],
  [19.1, 72.8],
  [21.6, 72.2],
  [20.8, 70.3],
  [22.8, 68.7],
  [24.2, 71.0],
  [26.9, 70.2],
  [29.8, 73.8],
  [32.5, 74.6],
  [35.5, 74.5]
];

const INDIA_BEACONS = [
  { name: 'Chennai Primary Corridor', lat: 13.08, lng: 80.27, primary: true },
  { name: 'Kerala (Wayanad/Idukki)', lat: 11.68, lng: 76.13, primary: false },
  { name: 'Uttarakhand (Chamoli)', lat: 30.4, lng: 79.32, primary: false },
  { name: 'Himachal Pradesh (Mandi)', lat: 31.71, lng: 76.93, primary: false },
  { name: 'Odisha Coast (Puri)', lat: 19.81, lng: 85.83, primary: false },
  { name: 'Assam (Majuli Basin)', lat: 26.95, lng: 94.16, primary: false },
  { name: 'Gujarat (Kutch Coast)', lat: 23.24, lng: 69.67, primary: false },
  { name: 'Maharashtra (Raigad)', lat: 18.51, lng: 73.18, primary: false },
  { name: 'Jammu & Kashmir', lat: 33.73, lng: 75.15, primary: false },
  { name: 'Rajasthan (Barmer)', lat: 25.75, lng: 71.39, primary: false }
];

// Base Y-rotation so India (avg ~79° E) faces +Z toward the camera
const INDIA_BASE_Y_ROTATION = Math.PI - 0.19;

function ProceduralEarth({ reducedMotion }) {
  const earthRef = useRef(null);
  const scanRingRef = useRef(null);

  const indiaOutlinePoints = useMemo(
    () => INDIA_OUTLINE_COORDS.map(([lat, lng]) => latLngToVec3(lat, lng, 1.622)),
    []
  );

  const markerPositions = useMemo(
    () =>
      INDIA_BEACONS.map((beacon) => ({
        ...beacon,
        pos: latLngToVec3(beacon.lat, beacon.lng, 1.64)
      })),
    []
  );

  const chennaiHaloPos = useMemo(() => latLngToVec3(13.08, 80.27, 1.635), []);

  useFrame(({ clock }, delta) => {
    if (reducedMotion) return;
    if (earthRef.current) {
      // Gentle oscillation keeps India centered while showing 3D orbital motion
      earthRef.current.rotation.y =
        INDIA_BASE_Y_ROTATION + Math.sin(clock.getElapsedTime() * 0.25) * 0.34;
    }
    if (scanRingRef.current) {
      scanRingRef.current.rotation.z += delta * 0.45;
    }
  });

  return (
    <group ref={earthRef} rotation={[0.12, INDIA_BASE_Y_ROTATION, 0]}>
      {/* Core planet sphere */}
      <mesh>
        <sphereGeometry args={[1.6, 48, 48]} />
        <meshStandardMaterial
          color="#13253e"
          roughness={0.65}
          metalness={0.25}
          emissive="#0b182b"
          emissiveIntensity={0.6}
        />
      </mesh>

      {/* Subtle geospatial wireframe grid */}
      <mesh>
        <sphereGeometry args={[1.612, 28, 20]} />
        <meshBasicMaterial color="#43C7D9" wireframe transparent opacity={0.14} />
      </mesh>

      {/* Atmospheric outer halo */}
      <mesh>
        <sphereGeometry args={[1.72, 36, 36]} />
        <meshBasicMaterial
          color="#43C7D9"
          transparent
          opacity={0.08}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Highlighted India Outline */}
      <Line
        points={indiaOutlinePoints}
        color="#43C7D9"
        lineWidth={2.2}
        transparent
        opacity={0.95}
      />

      {/* Primary Chennai Corridor Focus Ring */}
      <mesh position={chennaiHaloPos}>
        <sphereGeometry args={[0.095, 16, 16]} />
        <meshBasicMaterial color="#E84B4B" transparent opacity={0.22} />
      </mesh>

      {/* Indian Monitoring Beacons */}
      {markerPositions.map((beacon) => (
        <mesh key={beacon.name} position={beacon.pos}>
          <sphereGeometry args={[beacon.primary ? 0.048 : 0.026, 12, 12]} />
          <meshBasicMaterial color={beacon.primary ? '#E84B4B' : '#20B99A'} />
        </mesh>
      ))}

      {/* Equatorial scan ring */}
      <mesh ref={scanRingRef} rotation={[Math.PI / 2.2, 0.2, 0]}>
        <ringGeometry args={[1.82, 1.85, 72]} />
        <meshBasicMaterial color="#20B99A" side={THREE.DoubleSide} transparent opacity={0.42} />
      </mesh>
    </group>
  );
}

function OrbitingSatellite({ radius, speed, tilt, color, phase = 0, reducedMotion }) {
  const groupRef = useRef(null);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = reducedMotion ? phase : clock.getElapsedTime() * speed + phase;
    groupRef.current.position.set(
      Math.cos(t) * radius,
      Math.sin(t * 0.8) * Math.sin(tilt) * radius * 0.55,
      Math.sin(t) * radius
    );
    groupRef.current.lookAt(0, 0, 0);
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <boxGeometry args={[0.1, 0.08, 0.14]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.7} roughness={0.25} />
      </mesh>
      <mesh position={[0.16, 0, 0]}>
        <boxGeometry args={[0.18, 0.01, 0.09]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.45} />
      </mesh>
      <mesh position={[-0.16, 0, 0]}>
        <boxGeometry args={[0.18, 0.01, 0.09]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.45} />
      </mesh>
      <mesh position={[0, 0, 0.26]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.14, 0.42, 16, 1, true]} />
        <meshBasicMaterial color={color} transparent opacity={0.18} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function OrbitingDrone({ reducedMotion }) {
  const droneRef = useRef(null);

  useFrame(({ clock }) => {
    if (!droneRef.current) return;
    const t = reducedMotion ? 1.2 : clock.getElapsedTime() * 0.75;
    droneRef.current.position.set(
      Math.cos(t) * 2.02,
      Math.sin(t * 1.4) * 0.35 + 0.3,
      Math.sin(t) * 2.02
    );
    droneRef.current.rotation.y = -t;
  });

  return (
    <group ref={droneRef}>
      <mesh>
        <octahedronGeometry args={[0.055, 0]} />
        <meshStandardMaterial color="#F2B84B" emissive="#F2B84B" emissiveIntensity={0.5} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.09, 0.01, 8, 24]} />
        <meshBasicMaterial color="#43C7D9" />
      </mesh>
    </group>
  );
}

function OrbitalFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center rounded-2xl bg-[#101827] border border-[#43C7D9]/25 overflow-hidden p-6">
      <div className="relative flex h-60 w-60 items-center justify-center rounded-full border border-[#43C7D9]/30 bg-[#162235]/80">
        <div className="animate-radar-sweep absolute inset-0 rounded-full border-t-2 border-[#43C7D9]/70" />
        <div className="h-36 w-36 rounded-full border border-[#20B99A]/40 bg-[#101827] flex flex-col items-center justify-center text-center px-4">
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#43C7D9]">
            India Orbital View
          </span>
          <span className="mt-1 text-xs text-slate-300">
            2D Radar Fallback Active
          </span>
        </div>
      </div>
    </div>
  );
}

export default function EarthGlobeScene() {
  const [webglReady, setWebglReady] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setWebglReady(supportsWebGL());
    const mediaQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (mediaQuery) {
      setReducedMotion(mediaQuery.matches);
    }
  }, []);

  if (!webglReady) {
    return <OrbitalFallback />;
  }

  return (
    <div className="relative h-[340px] sm:h-[420px] lg:h-[470px] w-full rounded-2xl overflow-hidden border border-[#43C7D9]/25 bg-[#0c1422]">
      <SceneErrorBoundary fallback={<OrbitalFallback />}>
        <Canvas
          camera={{ position: [0, 1.1, 5.1], fov: 42 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.75} />
          <directionalLight position={[5, 4, 5]} intensity={1.4} color="#bfefff" />
          <pointLight position={[-4, -3, -4]} intensity={0.6} color="#20B99A" />

          <Stars radius={45} depth={30} count={900} factor={2.5} saturation={0} fade />

          <ProceduralEarth reducedMotion={reducedMotion} />

          {/* Orbital paths */}
          <mesh rotation={[Math.PI / 2.6, 0.35, 0]}>
            <torusGeometry args={[2.35, 0.008, 8, 96]} />
            <meshBasicMaterial color="#43C7D9" transparent opacity={0.3} />
          </mesh>
          <mesh rotation={[-Math.PI / 3.1, -0.4, 0]}>
            <torusGeometry args={[2.65, 0.008, 8, 96]} />
            <meshBasicMaterial color="#20B99A" transparent opacity={0.26} />
          </mesh>

          <OrbitingSatellite
            radius={2.35}
            speed={0.45}
            tilt={0.7}
            color="#43C7D9"
            phase={0}
            reducedMotion={reducedMotion}
          />
          <OrbitingSatellite
            radius={2.65}
            speed={-0.32}
            tilt={-0.9}
            color="#20B99A"
            phase={2.4}
            reducedMotion={reducedMotion}
          />
          <OrbitingDrone reducedMotion={reducedMotion} />

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate={false}
            rotateSpeed={0.6}
          />
        </Canvas>
      </SceneErrorBoundary>

      <div className="pointer-events-none absolute top-3 left-3 rounded-lg bg-[#101827]/80 border border-[#43C7D9]/30 px-2.5 py-1 font-mono text-[10px] text-[#43C7D9] backdrop-blur-sm">
        INDIA FOCUS · PRIMARY DEMO: CHENNAI CORRIDOR (RED) · SECONDARY ZONES (TEAL)
      </div>

      <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#101827]/80 border border-slate-700/80 px-3 py-2 backdrop-blur-sm">
        <span className="font-mono text-[11px] text-[#43C7D9]">
          INTERACTIVE 3D EARTH · DRAG TO ORBIT · 2 EO SATELLITES + 1 UAV (VISUAL DEMO)
        </span>
        <span className="font-mono text-[10px] text-[#F2B84B]">
          NOT LIVE SATELLITE TELEMETRY
        </span>
      </div>
    </div>
  );
}
