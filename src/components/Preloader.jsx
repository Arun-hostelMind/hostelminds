import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';

function SpinningShape() {
  const meshRef = useRef();

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.4;
      meshRef.current.rotation.y += delta * 0.6;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1}>
      <mesh ref={meshRef} scale={1.2}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial 
          color="#00f2fe" 
          emissive="#9d4edf"
          emissiveIntensity={0.6}
          wireframe={true} 
          transparent={true}
          opacity={0.9}
        />
      </mesh>
    </Float>
  );
}

export default function Preloader({ isLoading }) {
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      backgroundColor: 'var(--bg-dark)',
      zIndex: 999999,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      opacity: isLoading ? 1 : 0,
      pointerEvents: isLoading ? 'all' : 'none',
      transition: 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
    }}>
      <div style={{ width: '300px', height: '300px' }}>
        <Canvas camera={{ position: [0, 0, 4] }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#00f2fe" />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#9d4edf" />
          <SpinningShape />
        </Canvas>
      </div>
      <h2 style={{
        marginTop: '1rem',
        fontFamily: 'var(--font-title)',
        fontSize: '1.1rem',
        letterSpacing: '0.3em',
        textTransform: 'uppercase',
        color: 'var(--primary)',
        animation: 'pulse-glow 2s infinite ease-in-out'
      }}>
        Initializing
      </h2>
    </div>
  );
}
