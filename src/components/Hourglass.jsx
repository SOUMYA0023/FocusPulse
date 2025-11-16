import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useTimer } from '../context/TimerContext';

const Hourglass = () => {
  const { timeLeft, isActive, mode } = useTimer();
  const topSandRef = useRef();
  const bottomSandRef = useRef();
  
  // Calculate sand position based on time
  const totalSeconds = mode === 'focus' ? 25 * 60 : 5 * 60;
  const progress = 1 - (timeLeft / totalSeconds);
  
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
    </group>
  );
};

export default Hourglass;