'use client';

import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';

interface SpatialTypographyProps {
  scrollProgress: number;
}

const NAKULAN = ['N', 'A', 'K', 'U', 'L', 'A', 'N'];

export default function SpatialTypography({ scrollProgress }: SpatialTypographyProps) {
  const groupRef = useRef<THREE.Group>(null);
  const subtitleRef = useRef<THREE.Group>(null);
  
  // Letter config: initial spread vs converged positions
  const lettersConfig = useMemo(() => {
    return NAKULAN.map((letter, i) => {
      // Center based on typical font spacing (very rough approximation)
      const convergedX = (i - 3) * 1.5; 
      const spreadX = convergedX * 3 + (Math.random() - 0.5) * 10;
      const spreadY = (Math.random() - 0.5) * 8;
      const spreadZ = -5 - Math.random() * 20;
      
      const convergedY = 0;
      const convergedZ = -4; // Optimal reading distance
      
      const pastCameraZ = 5 + Math.random() * 5; // Zoom past camera
      
      return {
        letter,
        spreadPos: new THREE.Vector3(spreadX, spreadY, spreadZ),
        convergedPos: new THREE.Vector3(convergedX, convergedY, convergedZ),
        pastCameraPos: new THREE.Vector3(convergedX * 2, convergedY * 2, pastCameraZ),
        spreadRot: new THREE.Euler(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI),
        convergedRot: new THREE.Euler(0, 0, 0),
        phase: Math.random() * Math.PI * 2,
        speed: 0.5 + Math.random() * 1.5,
        amp: 0.1 + Math.random() * 0.3,
      };
    });
  }, []);

  const letterRefs = useRef<(THREE.Group | null)[]>([]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    // Animation based on scroll progress
    // 0 -> scattered
    // 0.15 -> converged
    // 0.3 -> past camera
    
    lettersConfig.forEach((config, i) => {
      const ref = letterRefs.current[i];
      if (!ref) return;

      let targetPos = new THREE.Vector3();
      let targetRot = new THREE.Euler();
      let opacity = 1;

      if (scrollProgress < 0.15) {
        // Interpolate between scattered and converged
        const t = Math.max(0, scrollProgress / 0.15); // 0 to 1
        // Ease in out
        const easeT = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
        
        targetPos.lerpVectors(config.spreadPos, config.convergedPos, easeT);
        
        // Slerp rotation requires quaternions
        const q1 = new THREE.Quaternion().setFromEuler(config.spreadRot);
        const q2 = new THREE.Quaternion().setFromEuler(config.convergedRot);
        q1.slerp(q2, easeT);
        targetRot.setFromQuaternion(q1);
        
        opacity = Math.max(0, (t - 0.2) / 0.8); // Fade in slightly after start

      } else if (scrollProgress < 0.3) {
        // Interpolate between converged and past camera
        const t = (scrollProgress - 0.15) / 0.15; // 0 to 1
        const easeT = t * t * t; // Accelerate past camera heavily
        
        targetPos.lerpVectors(config.convergedPos, config.pastCameraPos, easeT);
        targetRot.copy(config.convergedRot);
        opacity = Math.max(0, 1 - (t * 1.5)); // Fade out as it passes

      } else {
        targetPos.copy(config.pastCameraPos);
        targetRot.copy(config.convergedRot);
        opacity = 0;
      }

      // Add gentle floating
      if (scrollProgress > 0 && scrollProgress < 0.35) {
        targetPos.y += Math.sin(time * config.speed + config.phase) * config.amp;
      }

      ref.position.lerp(targetPos, 0.1); // Smooth following
      
      ref.rotation.x = THREE.MathUtils.lerp(ref.rotation.x, targetRot.x, 0.1);
      ref.rotation.y = THREE.MathUtils.lerp(ref.rotation.y, targetRot.y, 0.1);
      ref.rotation.z = THREE.MathUtils.lerp(ref.rotation.z, targetRot.z, 0.1);

      // Update opacity on text material
      ref.children.forEach(child => {
        // @ts-ignore
        if (child.material) {
           // @ts-ignore
          child.material.opacity = THREE.MathUtils.lerp(child.material.opacity, opacity, 0.1);
        }
      });
    });

    if (subtitleRef.current) {
        let opacity = 0;
        let yPos = -1.5;
        
        if (scrollProgress > 0.08 && scrollProgress < 0.25) {
            opacity = 1;
        } else if (scrollProgress >= 0.25) {
            opacity = 0;
            yPos = -1.5 - (scrollProgress - 0.25) * 20; // drop fast
        }
        
        subtitleRef.current.position.y = THREE.MathUtils.lerp(subtitleRef.current.position.y, yPos, 0.1);
        
        subtitleRef.current.children.forEach(child => {
            // @ts-ignore
            if (child.material) {
               // @ts-ignore
              child.material.opacity = THREE.MathUtils.lerp(child.material.opacity, opacity, 0.1);
            }
          });
    }

  });

  return (
    <group ref={groupRef}>
      {lettersConfig.map((config, i) => (
        <group key={i} ref={(el) => { letterRefs.current[i] = el; }}>
          <Text
            fontSize={2}
            color="#F1EEE7"
            anchorX="center"
            anchorY="middle"
            material-transparent={true}
            material-opacity={0}
          >
            {config.letter}
          </Text>
        </group>
      ))}
      
      <group ref={subtitleRef} position={[0, -1.5, -4]}>
          <Text
              fontSize={0.25}
              color="#C87941"
              anchorX="center"
              anchorY="middle"
              material-transparent={true}
              material-opacity={0}
              letterSpacing={0.2}
            >
              SOFTWARE ENGINEER
          </Text>
      </group>
    </group>
  );
}
