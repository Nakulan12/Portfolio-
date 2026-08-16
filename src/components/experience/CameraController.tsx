'use client';

import { useRef, useCallback } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface CameraControllerProps {
  scrollProgress: number;
  mousePosition: { x: number; y: number };
}

// Define camera keyframes for the journey through the universe
const CAMERA_KEYFRAMES = [
  // 0: Far away, looking at origin structure
  { pos: [0, 0, 40], look: [0, 0, 0], fov: 60 },
  // 1: Approaching the structure
  { pos: [0, 1, 22], look: [0, 0, -5], fov: 55 },
  // 2: Inside typography chamber
  { pos: [0, 0, 4], look: [0, 0, -10], fov: 50 },
  // 3: Identity zone — wide spatial view
  { pos: [2, 2, -5], look: [-2, 0, -15], fov: 50 },
  // 4: Craft zone — isometric perspective
  { pos: [0, 6, -16], look: [0, 0, -26], fov: 55 },
  // 5: Works zone — among project portals
  { pos: [0, 0, -26], look: [0, 0, -36], fov: 50 },
  // 6: Experience architecture — upward motion
  { pos: [3, 9, -36], look: [0, 2, -46], fov: 50 },
  // 7: Tech universe — constellation view
  { pos: [0, 0, -46], look: [0, 0, -56], fov: 55 },
  // 8: Path & achievements — kinetic depth
  { pos: [-2, 4, -56], look: [0, 0, -66], fov: 50 },
  // 9: Signal / contact — quiet shutdown
  { pos: [0, 0, -66], look: [0, 0, -76], fov: 50 },
] as const;

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(t: number): number {
  return t * t * (3 - 2 * t);
}

export default function CameraController({ scrollProgress, mousePosition }: CameraControllerProps) {
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3(0, 0, 40));
  const targetLook = useRef(new THREE.Vector3(0, 0, 0));
  const currentPos = useRef(new THREE.Vector3(0, 0, 40));
  const currentLook = useRef(new THREE.Vector3(0, 0, 0));

  const getInterpolatedKeyframe = useCallback((progress: number) => {
    const totalSegments = CAMERA_KEYFRAMES.length - 1;
    const segment = progress * totalSegments;
    const idx = Math.min(Math.floor(segment), totalSegments - 1);
    const t = smoothstep(segment - idx);

    const from = CAMERA_KEYFRAMES[idx];
    const to = CAMERA_KEYFRAMES[Math.min(idx + 1, totalSegments)];

    return {
      pos: [
        lerp(from.pos[0], to.pos[0], t),
        lerp(from.pos[1], to.pos[1], t),
        lerp(from.pos[2], to.pos[2], t),
      ],
      look: [
        lerp(from.look[0], to.look[0], t),
        lerp(from.look[1], to.look[1], t),
        lerp(from.look[2], to.look[2], t),
      ],
    };
  }, []);

  useFrame((_, delta) => {
    const keyframe = getInterpolatedKeyframe(scrollProgress);

    // Dynamic mouse parallax
    const mouseParallaxX = mousePosition.x * 0.6;
    const mouseParallaxY = mousePosition.y * 0.4;

    targetPos.current.set(
      keyframe.pos[0] + mouseParallaxX,
      keyframe.pos[1] + mouseParallaxY,
      keyframe.pos[2]
    );
    targetLook.current.set(
      keyframe.look[0] + mouseParallaxX * 0.3,
      keyframe.look[1] + mouseParallaxY * 0.3,
      keyframe.look[2]
    );

    // Smooth physics lerp
    const lerpFactor = 1 - Math.pow(0.04, delta);
    currentPos.current.lerp(targetPos.current, lerpFactor);
    currentLook.current.lerp(targetLook.current, lerpFactor);

    camera.position.copy(currentPos.current);
    camera.lookAt(currentLook.current);
  });

  return null;
}
