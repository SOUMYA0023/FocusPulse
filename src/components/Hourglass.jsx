import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { useTimer } from '../context/TimerContext';
import * as THREE from 'three';

const Hourglass = () => {
  const { timeLeft, isActive, mode } = useTimer();
  const topSandRef = useRef();
  const bottomSandRef = useRef();
  const sandParticlesRef = useRef();
  
  // Calculate sand position based on time
  const totalSeconds = mode === 'focus' ? 25 * 60 : 5 * 60;
  const progress = 1 - (timeLeft / totalSeconds);
  
  // Create sand particles
  const sandParticles = useMemo(() => {
    const particles = [];
    const particleCount = 100;
    
    for (let i = 0; i < particleCount; i++) {
      const position = new THREE.Vector3(
        (Math.random() - 0.5) * 0.5,
        Math.random() * 2 - 1,
        (Math.random() - 0.5) * 0.5
      );
      particles.push(position);
    }
    
    return particles;
  }, []);
  
  // Animate sand flow
  useFrame(() => {
    if (isActive && topSandRef.current && bottomSandRef.current) {
      // Animate top sand
      topSandRef.current.scale.y = Math.max(0.1, 1 - progress);
      topSandRef.current.position.y = 0.5 - (progress * 0.5);
      
      // Animate bottom sand
      bottomSandRef.current.scale.y = Math.max(0.1, progress);
      bottomSandRef.current.position.y = -0.5 + (progress * 0.5);
    }
  });
  
  return (
    <group position={[0, 0, 0]}>
      {/* Hourglass Glass */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.8, 0.8, 2, 32, 1, true]} />
        <meshPhysicalMaterial 
          color="#ffffff" 
          transparent 
          opacity={0.3} 
          roughness={0.1}
          metalness={0.1}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>
      
      {/* Hourglass Middle */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.1, 32]} />
        <meshPhysicalMaterial 
          color="#ffffff" 
          transparent 
          opacity={0.5}
          roughness={0.2}
          metalness={0.3}
        />
      </mesh>
      
      {/* Top Sand */}
      <mesh ref={topSandRef} position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.7, 0.7, 1, 32]} />
        <meshPhysicalMaterial 
          color={mode === 'focus' ? "#ef4444" : "#10b981"} 
          transparent 
          opacity={0.8}
          roughness={0.5}
        />
      </mesh>
      
      {/* Bottom Sand */}
      <mesh ref={bottomSandRef} position={[0, -0.5, 0]}>
        <cylinderGeometry args={[0.7, 0.7, 0.1, 32]} />
        <meshPhysicalMaterial 
          color={mode === 'focus' ? "#ef4444" : "#10b981"} 
          transparent 
          opacity={0.8}
          roughness={0.5}
        />
      </mesh>
      
      {/* Sand Particles (flowing effect) */}
      {isActive && (
        <instancedMesh ref={sandParticlesRef} args={[null, null, sandParticles.length]}>
          <sphereGeometry args={[0.02, 8, 8]} />
          <meshPhysicalMaterial 
            color={mode === 'focus' ? "#ef4444" : "#10b981"} 
            transparent 
            opacity={0.9}
          />
        </instancedMesh>
      )}
    </group>
  );
};

export default Hourglass;