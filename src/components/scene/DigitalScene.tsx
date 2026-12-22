"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Stars, Sparkles, Text } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function Core() {
  const group = useRef<THREE.Group>(null);
  const shell = useRef<THREE.Mesh>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.11 + state.pointer.x * delta * 0.08;
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, state.pointer.y * 0.12, 0.025);
    }
    if (shell.current) shell.current.rotation.y -= delta * 0.2;
    if (ringA.current) ringA.current.rotation.z += delta * 0.13;
    if (ringB.current) ringB.current.rotation.x -= delta * 0.09;
  });
  return <group ref={group}>
    <Float speed={1.1} rotationIntensity={0.12} floatIntensity={0.22}>
      <mesh><icosahedronGeometry args={[1.12, 4]}/><meshPhysicalMaterial color="#4d9fe9" metalness={0.78} roughness={0.16} transmission={0.12} thickness={0.9} clearcoat={1} emissive="#0a3970" emissiveIntensity={0.55}/></mesh>
      <mesh ref={shell} scale={1.012}><icosahedronGeometry args={[1.12, 2]}/><meshBasicMaterial color="#b9e3ff" wireframe transparent opacity={0.22}/></mesh>
      <mesh scale={0.7}><icosahedronGeometry args={[1.12, 1]}/><meshBasicMaterial color="#d7efff" wireframe transparent opacity={0.16}/></mesh>
    </Float>
    <mesh ref={ringA} rotation={[1.12,0.2,0.3]}><torusGeometry args={[1.65,0.009,10,180]}/><meshBasicMaterial color="#65b8ff" transparent opacity={0.78}/></mesh>
    <mesh ref={ringB} rotation={[0.3,1.1,0.7]}><torusGeometry args={[1.96,0.006,8,180]}/><meshBasicMaterial color="#b7dcff" transparent opacity={0.4}/></mesh>
    <mesh rotation={[0.8,0.2,0]}><torusGeometry args={[2.25,0.004,8,180]}/><meshBasicMaterial color="#3d8fe5" transparent opacity={0.32}/></mesh>
    <mesh position={[1.68,0.22,0.12]}><sphereGeometry args={[0.055,16,16]}/><meshBasicMaterial color="#d8f2ff"/></mesh>
    <mesh position={[-1.35,-1.05,0.6]}><sphereGeometry args={[0.04,12,12]}/><meshBasicMaterial color="#75bdff"/></mesh>
    <Text position={[0,-2.65,0]} fontSize={0.105} letterSpacing={0.22} color="#91bce5" anchorX="center">SYED MUHAMMAD ALI NAQVI</Text>
  </group>;
}

function SceneContents() {
  const points = useMemo(() => Array.from({length:48},(_,i)=>({
    position:[Math.sin(i*12.989)*(2.7+(i%4)*0.4),Math.cos(i*7.231)*(2.4+(i%5)*0.3),Math.sin(i*3.117)*2] as [number,number,number],
    scale:0.014+(i%4)*0.007,
  })),[]);
  return <>
    <ambientLight intensity={0.52}/><pointLight position={[4,3,4]} intensity={32} color="#6abaff"/><pointLight position={[-4,-2,-3]} intensity={18} color="#1b5ca0"/>
    <Stars radius={65} depth={32} count={520} factor={2} saturation={0} fade speed={0.25}/>
    <Sparkles count={34} scale={6.5} size={1.35} speed={0.18} color="#8bcaff"/>
    <Core/>
    {points.map((point,i)=><mesh key={i} position={point.position}><sphereGeometry args={[point.scale,7,7]}/><meshBasicMaterial color={i%5===0?"#d8efff":"#4c9eea"} transparent opacity={0.72}/></mesh>)}
  </>;
}

export default function DigitalScene() {
  return <Canvas camera={{position:[0,0,7.1],fov:42}} dpr={[1,1.25]} gl={{antialias:false,alpha:true,powerPreference:"low-power"}} fallback={<div className="scene-fallback"><div className="core-fallback"><div className="core-symbol">AN</div></div></div>}>
    <SceneContents/>
  </Canvas>;
}
