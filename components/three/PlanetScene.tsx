"use client";

import { Suspense, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, Stars } from "@react-three/drei";
import * as THREE from "three";
import type { RootState, ThreeEvent } from "@react-three/fiber";

interface PlanetSceneProps {
  onPlanetHover?: (planet: string | null) => void;
}

const ORBITAL_SPEEDS: Record<string, number> = {
  earth: 0.2,
  mars: 0.16,
  jupiter: 0.08
};

function Planet({
  position,
  colorMap,
  emissive,
  size,
  ringColor,
  name,
  onHover
}: {
  position: [number, number, number];
  colorMap: THREE.ColorRepresentation;
  emissive: THREE.ColorRepresentation;
  size: number;
  ringColor: THREE.ColorRepresentation;
  name: string;
  onHover?: (planet: string | null) => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const particleMaterialRef = useRef<THREE.PointsMaterial>(null);
  const [hovered, setHovered] = useState(false);

  const particleGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    const count = 220;
    const positions = new Float32Array(count * 3);
    const pseudoRandom = (seed: number) => {
      const result = Math.sin(seed * 12.9898 + size * 78.233) * 43758.5453;
      return result - Math.floor(result);
    };
    for (let i = 0; i < count; i += 1) {
      const angle = pseudoRandom(i + 1) * Math.PI * 2;
      const radius = size + 0.4 + pseudoRandom(i + 2) * 0.4;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = (pseudoRandom(i + 3) - 0.5) * 0.6;
      positions[i * 3 + 2] = Math.sin(angle) * radius;
    }
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geometry;
  }, [size]);

  useFrame((_state: RootState, delta: number) => {
    if (meshRef.current) {
      const velocity = ORBITAL_SPEEDS[name] ?? 0.1;
      meshRef.current.rotation.y += delta * velocity;
      const material = meshRef.current.material as THREE.MeshStandardMaterial;
      if (material) {
        const target = hovered ? 0.6 : 0.12;
        material.emissiveIntensity = THREE.MathUtils.lerp(material.emissiveIntensity, target, 0.08);
      }
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.08;
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y += delta * 0.3;
    }
    if (particleMaterialRef.current) {
      const targetOpacity = hovered ? 0.95 : 0.55;
      particleMaterialRef.current.opacity = THREE.MathUtils.lerp(
        particleMaterialRef.current.opacity,
        targetOpacity,
        0.08
      );
    }
  });

  return (
    <group
      position={position}
      onPointerOver={(event: ThreeEvent<PointerEvent>) => {
        event.stopPropagation();
        onHover?.(name);
        setHovered(true);
      }}
      onPointerOut={(event: ThreeEvent<PointerEvent>) => {
        event.stopPropagation();
        onHover?.(null);
        setHovered(false);
      }}
    >
      <Float floatIntensity={1.3} rotationIntensity={0.3} speed={2.4}>
        <mesh ref={meshRef}>
          <sphereGeometry args={[size, 64, 64]} />
          <meshStandardMaterial
            color={colorMap}
            emissive={emissive}
            emissiveIntensity={0.12}
            metalness={0.5}
            roughness={0.4}
          />
        </mesh>
      </Float>
      <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <torusGeometry args={[size + 0.5, 0.04, 16, 100]} />
        <meshBasicMaterial color={ringColor} transparent opacity={0.4} />
      </mesh>
      <points ref={particlesRef} geometry={particleGeometry} rotation={[Math.PI / 2, 0, 0]}>
        <pointsMaterial
          ref={particleMaterialRef}
          attach="material"
          size={0.04}
          color={emissive as THREE.ColorRepresentation}
          transparent
          opacity={0.5}
        />
      </points>
      <pointLight position={[position[0], position[1], position[2]]} intensity={1.2} distance={12} color={ringColor} />
    </group>
  );
}

export function PlanetScene({ onPlanetHover }: PlanetSceneProps) {
  const gradient = useMemo(() => new THREE.Color("#18224d"), []);

  return (
    <Canvas camera={{ position: [0, 0, 16], fov: 45 }} className="h-full w-full">
      <color attach="background" args={[gradient]} />
      <Suspense fallback={null}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={2} color="#00d4ff" />
        <directionalLight position={[-4, -8, -6]} intensity={1.5} color="#b537f2" />
        <Stars radius={60} depth={40} count={4500} factor={4} saturation={0} fade speed={1} />

        <Planet
          name="earth"
          position={[-4.5, 1.5, 0]}
          colorMap="#2d7ff9"
          emissive="#00d4ff"
          size={2.4}
          ringColor="#00d4ff"
          onHover={onPlanetHover}
        />
        <Planet
          name="mars"
          position={[2.8, 2.2, -2]}
          colorMap="#b537f2"
          emissive="#ff006e"
          size={1.8}
          ringColor="#b537f26e"
          onHover={onPlanetHover}
        />
        <Planet
          name="jupiter"
          position={[4.2, -1.6, 2]}
          colorMap="#f5a05c"
          emissive="#ffd700"
          size={3.6}
          ringColor="#ffd700a1"
          onHover={onPlanetHover}
        />
      </Suspense>
      <OrbitControls enablePan={false} enableZoom={false} autoRotate autoRotateSpeed={0.8} />
    </Canvas>
  );
}
