"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Stars, Sparkles } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function Core() {
  const mesh = useRef<THREE.Mesh>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (mesh.current) {
      mesh.current.rotation.y += delta * 0.16;
      mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.22) * 0.12;
    }
    if (ringA.current) ringA.current.rotation.z += delta * 0.12;
    if (ringB.current) ringB.current.rotation.x -= delta * 0.1;
  });

  return (
    <group>
      <Float speed={1.2} rotationIntensity={0.12} floatIntensity={0.28}>
        <mesh ref={mesh}>
          <icosahedronGeometry args={[1.18, 5]} />
          <meshPhysicalMaterial
            color="#5aaeff"
            metalness={0.72}
            roughness={0.18}
            transmission={0.18}
            thickness={0.8}
            clearcoat={1}
            emissive="#0a3b70"
            emissiveIntensity={0.5}
          />
        </mesh>
        <mesh scale={0.82}>
          <icosahedronGeometry args={[1.18, 3]} />
          <meshBasicMaterial color="#b9e3ff" wireframe transparent opacity={0.18} />
        </mesh>
      </Float>
      <mesh ref={ringA} rotation={[1.15, 0.2, 0.3]}>
        <torusGeometry args={[1.72, 0.009, 12, 220]} />
        <meshBasicMaterial color="#65b8ff" transparent opacity={0.7} />
      </mesh>
      <mesh ref={ringB} rotation={[0.3, 1.1, 0.7]}>
        <torusGeometry args={[2.05, 0.006, 10, 220]} />
        <meshBasicMaterial color="#b7dcff" transparent opacity={0.36} />
      </mesh>
      <mesh rotation={[0.8, 0.2, 0]}>
        <torusGeometry args={[2.34, 0.004, 8, 220]} />
        <meshBasicMaterial color="#3d8fe5" transparent opacity={0.3} />
      </mesh>
    </group>
  );
}

function SceneContents() {
  const points = useMemo(() => Array.from({ length: 70 }, (_, i) => ({
    position: [
      Math.sin(i * 12.989) * (2.8 + (i % 4) * 0.45),
      Math.cos(i * 7.231) * (2.5 + (i % 5) * 0.35),
      Math.sin(i * 3.117) * 2.2,
    ] as [number, number, number],
    scale: 0.018 + (i % 4) * 0.008,
  })), []);

  return (
    <>
      <ambientLight intensity={0.55} />
      <pointLight position={[4, 3, 4]} intensity={34} color="#6abaff" />
      <pointLight position={[-4, -2, -3]} intensity={20} color="#1b5ca0" />
      <Stars radius={70} depth={35} count={850} factor={2.1} saturation={0} fade speed={0.35} />
      <Sparkles count={55} scale={7} size={1.5} speed={0.22} color="#8bcaff" />
      <Core />
      {points.map((point, i) => (
        <mesh key={i} position={point.position}>
          <sphereGeometry args={[point.scale, 8, 8]} />
          <meshBasicMaterial color={i % 5 === 0 ? "#d8efff" : "#4c9eea"} transparent opacity={0.7} />
        </mesh>
      ))}
    </>
  );
}

export default function DigitalScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7.2], fov: 42 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: "default" }}
      fallback={<div className="scene-fallback"><div className="core-fallback"><div className="core-symbol">ALI</div></div></div>}
    >
      <SceneContents />
    </Canvas>
  );
}