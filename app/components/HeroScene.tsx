'use client';

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Sparkles, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

function Cross(props: any) {
  const meshRef = useRef<THREE.Group>(null);

  // Gentle rotation based on mouse movement could be added here
  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    // Subtle breathing rotation
    meshRef.current.rotation.y = Math.sin(t / 4) * 0.1;
    meshRef.current.rotation.x = Math.cos(t / 4) * 0.05;
  });

  const goldMaterial = new THREE.MeshStandardMaterial({
    color: '#FFD700',
    roughness: 0.1,
    metalness: 0.8,
    emissive: '#553300',
    emissiveIntensity: 0.2,
  });

  return (
    <group ref={meshRef} {...props}>
      {/* Vertical Beam */}
      <mesh castShadow receiveShadow position={[0, 1, 0]} material={goldMaterial}>
        <boxGeometry args={[0.6, 4, 0.6]} />
      </mesh>
      {/* Horizontal Beam */}
      <mesh castShadow receiveShadow position={[0, 2, 0]} material={goldMaterial}>
        <boxGeometry args={[2.8, 0.6, 0.6]} />
      </mesh>
    </group>
  );
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0 -z-10 h-screen w-full">
      <Canvas shadows camera={{ position: [0, 0, 8], fov: 45 }}>
        <fog attach="fog" args={['#0f172a', 5, 20]} />
        
        {/* Lighting */}
        <ambientLight intensity={0.5} />
        <spotLight
          position={[10, 10, 10]}
          angle={0.15}
          penumbra={1}
          intensity={2}
          castShadow
        />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#4c1d95" />

        {/* Floating Particles / "Holy Spirit" symbolism */}
        <Sparkles count={100} scale={12} size={4} speed={0.4} opacity={0.5} color="#FFF" />

        {/* The Cross */}
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
          <Cross position={[0, -1, 0]} />
        </Float>

        {/* Shadows */}
        <ContactShadows opacity={0.6} scale={10} blur={2.5} far={4} />
        
        {/* Environment Reflections */}
        <Environment preset="city" />
      </Canvas>
      
      {/* Gradient Overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/30 via-transparent to-slate-900 pointer-events-none" />
    </div>
  );
}