import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Sphere, Float, Environment } from '@react-three/drei';
import * as THREE from 'three';

const OrganicShape = () => {
  const materialRef = useRef<any>(null!);
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    if (materialRef.current) {
      // Color shift between Indigo (Blue-ish) and Purple
      const colorA = new THREE.Color("#4338ca"); // Indigo-700
      const colorB = new THREE.Color("#7e22ce"); // Purple-700
      
      // Smooth sine wave 0 to 1
      const alpha = (Math.sin(t * 0.5) + 1) / 2;
      
      materialRef.current.color.lerpColors(colorA, colorB, alpha);
    }

    if (meshRef.current) {
      // Gentle pulsation
      const baseScale = 2;
      const pulsation = Math.sin(t * 0.8) * 0.1; // Slow breathing effect
      const newScale = baseScale + pulsation;
      meshRef.current.scale.setScalar(newScale);
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <Sphere ref={meshRef} args={[1, 100, 100]} scale={2}>
        <MeshDistortMaterial
          ref={materialRef}
          color="#4338ca"
          attach="material"
          distort={0.4}
          speed={2}
          roughness={0.3}
          metalness={0.8}
        />
      </Sphere>
    </Float>
  );
};

const Scene: React.FC = () => {
  return (
    <div className="absolute inset-0 -z-10 bg-zinc-950 overflow-hidden">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} color="#a1a1aa" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#e4e4e7" />
        <OrganicShape />
        <Environment preset="city" />
        <fog attach="fog" args={['#09090b', 5, 15]} />
      </Canvas>
      {/* Overlay gradient for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent pointer-events-none" />
    </div>
  );
};

export default Scene;