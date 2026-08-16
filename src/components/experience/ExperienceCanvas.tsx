'use client';

import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import CameraController from '@/components/experience/CameraController';
import ParticleField from '@/components/experience/ParticleField';
import CosmicStructure from '@/components/experience/CosmicStructure';
import SpatialTypography from '@/components/experience/SpatialTypography';

interface ExperienceCanvasProps {
  scrollProgress: number;
  mousePosition: { x: number; y: number };
}

function Scene({ scrollProgress, mousePosition }: ExperienceCanvasProps) {
  return (
    <>
      <CameraController scrollProgress={scrollProgress} mousePosition={mousePosition} />
      <ambientLight intensity={0.15} />
      <pointLight position={[10, 10, 10]} intensity={0.3} color="#C87941" />
      <pointLight position={[-10, -5, -20]} intensity={0.2} color="#8A8A8A" />
      <fog attach="fog" args={['#0A0A0A', 20, 80]} />
      <Suspense fallback={null}>
        <ParticleField scrollProgress={scrollProgress} mousePosition={mousePosition} />
        <CosmicStructure scrollProgress={scrollProgress} mousePosition={mousePosition} />
        <SpatialTypography scrollProgress={scrollProgress} />
      </Suspense>
    </>
  );
}

export default function ExperienceCanvas({ scrollProgress, mousePosition }: ExperienceCanvasProps) {
  return (
    <Canvas
      className="!fixed inset-0"
      camera={{ position: [0, 0, 40], fov: 60, near: 0.1, far: 200 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
      style={{ background: '#0A0A0A' }}
    >
      <Scene scrollProgress={scrollProgress} mousePosition={mousePosition} />
    </Canvas>
  );
}
