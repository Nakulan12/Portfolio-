'use client'

import React, { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface CosmicStructureProps {
  scrollProgress?: number
  mousePosition?: { x: number; y: number }
}

export default function CosmicStructure({ scrollProgress = 0, mousePosition = { x: 0, y: 0 } }: CosmicStructureProps) {
  const groupRef = useRef<THREE.Group>(null)
  const knotRef = useRef<THREE.Mesh>(null)
  const cubesRef = useRef<THREE.InstancedMesh>(null)
  const ringsRef = useRef<THREE.Group>(null)
  const lineSegmentsRef = useRef<THREE.LineSegments>(null)

  const cubeCount = 250
  const connectionCount = 50

  const cubesData = useMemo(() => {
    const data = []
    for (let i = 0; i < cubeCount; i++) {
      const radius = 2 + Math.random() * 4
      const speed = (0.2 + Math.random() * 0.8) * (Math.random() < 0.5 ? 1 : -1)
      const angle = Math.random() * Math.PI * 2
      const axis = new THREE.Vector3(
        Math.random() - 0.5,
        Math.random() - 0.5,
        Math.random() - 0.5
      ).normalize()
      data.push({ radius, speed, angle, axis, initialPhase: Math.random() * Math.PI * 2 })
    }
    return data
  }, [cubeCount])

  // Create line connections between random pairs
  const lineConnections = useMemo(() => {
    const connections: [number, number][] = []
    for (let i = 0; i < connectionCount; i++) {
      const a = Math.floor(Math.random() * cubeCount)
      const b = Math.floor(Math.random() * cubeCount)
      if (a !== b) connections.push([a, b])
    }
    return connections
  }, [cubeCount, connectionCount])

  // Buffer geometry for all line segments (2 vertices per line)
  const lineGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry()
    const positions = new Float32Array(connectionCount * 2 * 3)
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return geometry
  }, [connectionCount])

  const dummy = useMemo(() => new THREE.Object3D(), [])
  const cubePositions = useRef<THREE.Vector3[]>(new Array(cubeCount).fill(null).map(() => new THREE.Vector3()))

  useFrame((state) => {
    const time = state.clock.getElapsedTime()
    
    // Dispersion factor based on scrollProgress
    let dispersion = 1
    if (scrollProgress > 0.3) {
      dispersion += (scrollProgress - 0.3) * 5
    }
    if (scrollProgress > 0.6) {
      dispersion += (scrollProgress - 0.6) * 10
    }
    
    // Breathing effect
    const breatheScale = 0.95 + Math.sin(time * 2) * 0.05
    const baseScale = breatheScale / (1 + scrollProgress * 0.5)

    if (groupRef.current) {
      // Tilt based on mouse position
      const targetRotationX = mousePosition.y * 0.5
      const targetRotationY = mousePosition.x * 0.5
      groupRef.current.rotation.x += (targetRotationX - groupRef.current.rotation.x) * 0.05
      groupRef.current.rotation.y += (targetRotationY - groupRef.current.rotation.y) * 0.05
      groupRef.current.scale.setScalar(baseScale)
    }

    if (knotRef.current) {
      knotRef.current.rotation.y = time * 0.2
      knotRef.current.rotation.x = time * 0.1
    }

    if (ringsRef.current) {
      ringsRef.current.children[0].rotation.y = time * 0.5
      ringsRef.current.children[1].rotation.x = time * -0.4
      ringsRef.current.children[2].rotation.z = time * 0.3
    }

    // Update orbiting cubes
    cubesData.forEach((cube, i) => {
      const currentAngle = cube.angle + time * cube.speed
      const position = new THREE.Vector3(cube.radius * dispersion, 0, 0)
      position.applyAxisAngle(cube.axis, currentAngle)
      
      // Random wobble
      position.x += Math.sin(time * 2 + cube.initialPhase) * 0.2 * dispersion
      position.y += Math.cos(time * 3 + cube.initialPhase) * 0.2 * dispersion
      
      cubePositions.current[i].copy(position)

      dummy.position.copy(position)
      dummy.rotation.x = time + cube.initialPhase
      dummy.rotation.y = time * 0.5 + cube.initialPhase
      dummy.scale.setScalar(0.05)
      dummy.updateMatrix()
      
      if (cubesRef.current) {
        cubesRef.current.setMatrixAt(i, dummy.matrix)
      }
    })
    
    if (cubesRef.current) {
      cubesRef.current.instanceMatrix.needsUpdate = true
    }

    // Update line segments positions
    if (lineSegmentsRef.current) {
      const positions = lineSegmentsRef.current.geometry.attributes.position as THREE.BufferAttribute
      lineConnections.forEach((conn, index) => {
        const posA = cubePositions.current[conn[0]]
        const posB = cubePositions.current[conn[1]]
        
        const dist = posA.distanceTo(posB)
        const offset = index * 6
        if (dist < 4 * dispersion && scrollProgress < 0.8) {
          positions.setXYZ(index * 2, posA.x, posA.y, posA.z)
          positions.setXYZ(index * 2 + 1, posB.x, posB.y, posB.z)
        } else {
          // Hide by collapsing segment to origin
          positions.setXYZ(index * 2, 0, 0, 0)
          positions.setXYZ(index * 2 + 1, 0, 0, 0)
        }
      })
      positions.needsUpdate = true
    }
  })

  return (
    <group ref={groupRef}>
      {/* Central Torus Knot */}
      <mesh ref={knotRef}>
        <torusKnotGeometry args={[1.5, 0.4, 128, 16]} />
        <meshBasicMaterial color="#F1EEE7" wireframe transparent opacity={0.15} />
      </mesh>

      {/* 3 Concentric Rings */}
      <group ref={ringsRef}>
        {[2.5, 3.0, 3.5].map((radius, i) => (
          <mesh key={i} rotation={[Math.random() * Math.PI, Math.random() * Math.PI, 0]}>
            <torusGeometry args={[radius, 0.02, 16, 64]} />
            <meshBasicMaterial color="#8A8A8A" transparent opacity={0.4} />
          </mesh>
        ))}
      </group>

      {/* Orbiting Cubes */}
      <instancedMesh ref={cubesRef} args={[undefined, undefined, cubeCount]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial color="#C87941" />
      </instancedMesh>

      {/* Network Lines */}
      <lineSegments ref={lineSegmentsRef} geometry={lineGeometry}>
        <lineBasicMaterial color="#C87941" transparent opacity={0.2} />
      </lineSegments>
    </group>
  )
}
