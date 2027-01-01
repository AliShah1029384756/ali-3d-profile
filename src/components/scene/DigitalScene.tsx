"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Sparkles, Stars } from "@react-three/drei";
import { useEffect, useMemo, useRef, useSyncExternalStore } from "react";
import * as THREE from "three";
import SceneFallback from "./SceneFallback";

function subscribeToMotionPreference(onChange: () => void) {
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  // Safari versions before MediaQueryList.addEventListener use addListener.
  if (mediaQuery.addEventListener) {
    mediaQuery.addEventListener("change", onChange);
    return () => mediaQuery.removeEventListener("change", onChange);
  }

  mediaQuery.addListener(onChange);
  return () => mediaQuery.removeListener(onChange);
}

function getMotionPreference() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getServerMotionPreference() {
  // Prefer a motion-safe first frame until the browser preference is known.
  return true;
}

function useReducedMotionPreference() {
  return useSyncExternalStore(
    subscribeToMotionPreference,
    getMotionPreference,
    getServerMotionPreference,
  );
}

function CameraRig() {
  const { camera, size } = useThree();

  useEffect(() => {
    const aspect = size.width / Math.max(size.height, 1);
    camera.position.set(0, 0, aspect < 0.72 ? 8.35 : aspect < 1.05 ? 7.7 : 7.35);
    camera.lookAt(0, 0, 0);
    (camera as THREE.PerspectiveCamera).updateProjectionMatrix();
  }, [camera, size.width, size.height]);

  return null;
}

function Satellite({ radius, speed, phase, color, size, reducedMotion }: {
  radius: number; speed: number; phase: number; color: string; size: number; reducedMotion: boolean;
}) {
  const orbit = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (orbit.current && !reducedMotion) orbit.current.rotation.y += Math.min(delta, 0.05) * speed;
  });
  return (
    <group ref={orbit} rotation={[0.45 + phase * 0.12, phase, 0.3]}>
      <mesh position={[radius, 0, 0]}>
        <sphereGeometry args={[size, 18, 18]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.6} metalness={0.35} roughness={0.22} />
      </mesh>
      <mesh position={[radius, 0, 0]} scale={2.2}>
        <sphereGeometry args={[size, 12, 12]} />
        <meshBasicMaterial color={color} transparent opacity={0.1} />
      </mesh>
    </group>
  );
}

function Core({ activated, onActivate, reducedMotion }: {
  activated: boolean; onActivate: () => void; reducedMotion: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  const shell = useRef<THREE.Mesh>(null);
  const innerShell = useRef<THREE.Mesh>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  const ringC = useRef<THREE.Mesh>(null);
  const ringD = useRef<THREE.Mesh>(null);
  const ringE = useRef<THREE.Mesh>(null);
  const pulse = useRef(1);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const dt = Math.min(delta, 0.05);
    if (group.current) {
      group.current.rotation.y += dt * (0.1 + state.pointer.x * 0.13);
      group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, state.pointer.y * 0.2, 2.2, dt);
      pulse.current = THREE.MathUtils.damp(pulse.current, activated ? 1.105 : 1, 3.5, dt);
      group.current.scale.setScalar(pulse.current);
    }
    if (shell.current) shell.current.rotation.y -= dt * 0.19;
    if (innerShell.current) innerShell.current.rotation.x += dt * 0.16;
    if (ringA.current) ringA.current.rotation.z += dt * 0.12;
    if (ringB.current) ringB.current.rotation.x -= dt * 0.085;
    if (ringC.current) ringC.current.rotation.y += dt * 0.055;
    if (ringD.current) ringD.current.rotation.x += dt * 0.035;
    if (ringE.current) ringE.current.rotation.z -= dt * 0.025;
  });

  return (
    <group ref={group}>
      <mesh scale={1.52}>
        <sphereGeometry args={[1.12, 36, 36]} />
        <meshBasicMaterial color="#2589e8" transparent opacity={activated ? 0.085 : 0.045} side={THREE.BackSide} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      <mesh scale={1.34}>
        <sphereGeometry args={[1.12, 32, 32]} />
        <meshBasicMaterial color="#65c7ff" transparent opacity={activated ? 0.065 : 0.035} side={THREE.BackSide} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      <Float speed={0.85} rotationIntensity={reducedMotion ? 0 : 0.08} floatIntensity={reducedMotion ? 0 : 0.18}>
        <mesh
          onPointerOver={(event) => {
            event.stopPropagation();
            (event.nativeEvent.target as HTMLCanvasElement | null)?.style.setProperty("cursor", "pointer");
          }}
          onPointerOut={(event) => {
            event.stopPropagation();
            (event.nativeEvent.target as HTMLCanvasElement | null)?.style.setProperty("cursor", "grab");
          }}
          onClick={(event) => {
            event.stopPropagation();
            onActivate();
          }}
        >
          <icosahedronGeometry args={[1.28, 4]} />
          <meshPhysicalMaterial
            color={activated ? "#76c8ff" : "#4d9fe9"}
            metalness={0.72}
            roughness={0.19}
            transmission={0.08}
            thickness={0.8}
            clearcoat={1}
            clearcoatRoughness={0.12}
            emissive={activated ? "#145a9a" : "#0a3970"}
            emissiveIntensity={activated ? 0.9 : 0.5}
          />
        </mesh>
        <mesh ref={shell} scale={1.012}>
          <icosahedronGeometry args={[1.28, 2]} />
          <meshBasicMaterial color="#b9e3ff" wireframe transparent opacity={0.25} />
        </mesh>
        <mesh ref={innerShell} scale={0.69}>
          <icosahedronGeometry args={[1.28, 1]} />
          <meshBasicMaterial color="#d7efff" wireframe transparent opacity={0.2} />
        </mesh>
      </Float>
      <mesh ref={ringA} rotation={[1.12, 0.2, 0.3]}>
        <torusGeometry args={[1.63, 0.009, 10, 180]} />
        <meshBasicMaterial color={activated ? "#b8e5ff" : "#65b8ff"} transparent opacity={activated ? 1 : 0.82} />
      </mesh>
      <mesh ref={ringB} rotation={[0.3, 1.1, 0.7]}>
        <torusGeometry args={[1.94, 0.006, 8, 180]} />
        <meshBasicMaterial color={activated ? "#d7f0ff" : "#b7dcff"} transparent opacity={activated ? 0.68 : 0.48} />
      </mesh>
      <mesh ref={ringC} rotation={[0.8, 0.2, 0]}>
        <torusGeometry args={[2.22, 0.004, 8, 180]} />
        <meshBasicMaterial color={activated ? "#70c7ff" : "#3d8fe5"} transparent opacity={activated ? 0.52 : 0.34} />
      </mesh>
      <mesh ref={ringD} rotation={[1.38, 0.5, 0.18]}>
        <torusGeometry args={[2.52, 0.005, 8, 220]} />
        <meshBasicMaterial color={activated ? "#a9e0ff" : "#72c7ff"} transparent opacity={activated ? 0.46 : 0.32} />
      </mesh>
      <mesh ref={ringE} rotation={[0.18, 1.22, 0.92]}>
        <torusGeometry args={[2.72, 0.003, 8, 220, Math.PI * 1.42]} />
        <meshBasicMaterial color={activated ? "#d9f3ff" : "#b4e4ff"} transparent opacity={activated ? 0.38 : 0.26} />
      </mesh>
      <mesh rotation={[0.2, 0.5, 0.8]}>
        <torusGeometry args={[1.48, 0.018, 8, 160]} />
        <meshBasicMaterial color="#70c9ff" transparent opacity={0.2} />
      </mesh>
      <Satellite radius={1.82} speed={0.34} phase={0.7} color="#d8f2ff" size={0.064} reducedMotion={reducedMotion} />
      <Satellite radius={2.28} speed={-0.22} phase={2.1} color="#75bdff" size={0.047} reducedMotion={reducedMotion} />
      <Satellite radius={2.62} speed={0.15} phase={4.2} color="#8ce8ff" size={0.034} reducedMotion={reducedMotion} />

    </group>
  );
}

function SceneContents({ activated, onActivate, reducedMotion }: {
  activated: boolean; onActivate: () => void; reducedMotion: boolean;
}) {
  const { size } = useThree();
  const isCompact = size.width < 440;
  const pointField = useRef<THREE.InstancedMesh>(null);
  const points = useMemo(() => {
    const count = isCompact ? 24 : 48;
    return Array.from({ length: count }, (_, i) => ({
      position: [
        Math.sin(i * 12.989) * (2.7 + (i % 4) * 0.4),
        Math.cos(i * 7.231) * (2.4 + (i % 5) * 0.3),
        Math.sin(i * 3.117) * 2,
      ] as [number, number, number],
      scale: 0.014 + (i % 4) * 0.007,
    }));
  }, [isCompact]);

  useEffect(() => {
    const field = pointField.current;
    if (!field) return;
    const transform = new THREE.Object3D();
    points.forEach((point, index) => {
      transform.position.set(...point.position);
      transform.scale.setScalar(point.scale);
      transform.updateMatrix();
      field.setMatrixAt(index, transform.matrix);
      field.setColorAt(index, new THREE.Color(index % 5 === 0 ? "#d8efff" : "#4c9eea"));
    });
    field.instanceMatrix.needsUpdate = true;
    if (field.instanceColor) field.instanceColor.needsUpdate = true;
  }, [points]);

  return (
    <>
      <ambientLight intensity={0.42} />
      <directionalLight position={[-3.5, 4.5, 5]} intensity={1.15} color="#c4e5ff" />
      <pointLight position={[4, 3, 4]} intensity={28} color="#6abaff" />
      <pointLight position={[-4, -2, -3]} intensity={15} color="#1b5ca0" />
      <pointLight position={[0, 4, -2]} intensity={8} color="#8ce8ff" />
      <Stars radius={55} depth={30} count={isCompact ? 220 : 520} factor={1.8} saturation={0} fade speed={reducedMotion ? 0 : 0.18} />
      <Sparkles count={isCompact ? 16 : 34} scale={6.2} size={1.2} speed={reducedMotion ? 0 : 0.14} color="#8bcaff" />
      <Core activated={activated} onActivate={onActivate} reducedMotion={reducedMotion} />
      <instancedMesh ref={pointField} args={[undefined, undefined, points.length]}>
        <sphereGeometry args={[1, 7, 7]} />
        <meshBasicMaterial vertexColors transparent opacity={0.72} />
      </instancedMesh>
    </>
  );
}

export default function DigitalScene({ activated, onActivate, isVisible }: {
  activated: boolean; onActivate: () => void; isVisible: boolean;
}) {
  const reducedMotion = useReducedMotionPreference();

  return (
    <Canvas
      // A static reduced-motion scene only needs a frame when React state changes.
      frameloop={reducedMotion || !isVisible ? "demand" : "always"}
      camera={{ position: [0, 0, 7.15], fov: 42, near: 0.1, far: 100 }}
      dpr={[1, 1.25]}
      gl={{ antialias: false, alpha: true, powerPreference: "low-power", stencil: false }}
      fallback={<SceneFallback />}
      aria-label="Interactive 3D digital identity. Move the pointer to influence the core, or activate it by clicking or tapping."
    >
      <CameraRig />
      <SceneContents activated={activated} onActivate={onActivate} reducedMotion={reducedMotion} />
    </Canvas>
  );
}
