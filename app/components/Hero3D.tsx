'use client';

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars, Cloud, Sparkles, Environment, SpotLight } from '@react-three/drei';
import * as THREE from 'three';

function GlowingCross() {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    // Slow, majestic rotation
    meshRef.current.rotation.y = Math.sin(t / 6) * 0.2;
  });

  // Advanced Gold Material
  const material = new THREE.MeshPhysicalMaterial({
    color: '#FDB931', // Gold
    metalness: 1,
    roughness: 0.2,
    clearcoat: 1,
    clearcoatRoughness: 0.1,
    reflectivity: 1,
    emissive: '#5C3A00',
    emissiveIntensity: 0.2,
  });

  return (
    <group ref={meshRef}>
      {/* Vertical Beam */}
      <mesh castShadow receiveShadow position={[0, 0.5, 0]} material={material}>
        <boxGeometry args={[0.5, 6, 0.5]} />
      </mesh>
      {/* Horizontal Beam */}
      <mesh castShadow receiveShadow position={[0, 2, 0]} material={material}>
        <boxGeometry args={[3.5, 0.5, 0.5]} />
      </mesh>
    </group>
  );
}

function Rig() {
  // Camera rig that follows mouse slightly for parallax effect
  useFrame((state) => {
    state.camera.position.lerp({ 
      x: (state.mouse.x * 2), 
      y: (state.mouse.y * 1) + 1, 
      z: 12 
    }, 0.05);
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function Hero3D() {
  return (
    <div className="absolute inset-0 -z-10 w-full h-[110vh]">
      <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 0, 12], fov: 35 }}>
        <Rig />
        
        {/* Atmospheric Lighting */}
        <ambientLight intensity={0.2} color="#202040" />
        <SpotLight
          position={[10, 15, 10]}
          angle={0.3}
          penumbra={1}
          intensity={200}
          castShadow
          shadow-bias={-0.0001}
          color="#ffeedd"
        />
        <pointLight position={[-10, -5, -10]} intensity={5} color="#6b21a8" />

        {/* The Cross */}
        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={1}>
          <GlowingCross />
        </Float>

        {/* Environment Details */}
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        
        {/* FIXED CLOUDS: Replaced width/depth with 'bounds' [x, y, z] */}
        <Cloud 
          opacity={0.5} 
          speed={0.4} 
          bounds={[10, 2, 2]} // [Width, Height, Depth]
          segments={20} 
          position={[-5, -2, -5]} 
          color="#a5b4fc" 
        />
        
        <Cloud 
          opacity={0.5} 
          speed={0.4} 
          bounds={[10, 2, 2]} // [Width, Height, Depth]
          segments={20} 
          position={[5, 2, -10]} 
          color="#fbbf24" 
        />

        <Sparkles count={150} scale={10} size={3} speed={0.3} opacity={0.6} color="#FFD700" />

        <Environment preset="city" />
        
        {/* Post Processing Fog for depth */}
        <fog attach="fog" args={['#0f172a', 8, 25]} />
      </Canvas>
    </div>
  );
}