'use client'

import React, { useMemo, useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

interface ParticleFieldProps {
  scrollProgress?: number
  mousePosition?: { x: number; y: number }
}

export default function ParticleField({ scrollProgress = 0, mousePosition = { x: 0, y: 0 } }: ParticleFieldProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null)
  const { size, camera } = useThree()
  
  const isMobile = size.width < 768
  const particleCount = isMobile ? 400 : 2000
  const radius = isMobile ? 22 : 30

  // Pre-calculate random values for each particle
  const particlesData = useMemo(() => {
    const data = []
    const ivory = new THREE.Color('#F1EEE7')
    const copper = new THREE.Color('#C87941')
    
    for (let i = 0; i < particleCount; i++) {
      // Spherical distribution
      const u = Math.random()
      const v = Math.random()
      const theta = 2 * Math.PI * u
      const phi = Math.acos(2 * v - 1)
      const r = Math.cbrt(Math.random()) * radius
      
      const x = r * Math.sin(phi) * Math.cos(theta)
      const y = r * Math.sin(phi) * Math.sin(theta)
      const z = r * Math.cos(phi)
      
      const particleSize = 0.01 + Math.random() * 0.03
      
      // 5% copper, 95% ivory
      const isCopper = Math.random() < 0.05
      const particleColor = isCopper ? copper : ivory
      
      data.push({
        basePosition: new THREE.Vector3(x, y, z),
        position: new THREE.Vector3(x, y, z),
        phase: Math.random() * Math.PI * 2,
        speed: 0.2 + Math.random() * 0.5,
        color: particleColor,
        size: particleSize
      })
    }
    return data
  }, [particleCount, radius])

  const dummy = useMemo(() => new THREE.Object3D(), [])
  const mouseVec = useRef(new THREE.Vector2())
  const raycaster = useRef(new THREE.Raycaster())

  const colorArray = useMemo(() => {
    const array = new Float32Array(particleCount * 3)
    particlesData.forEach((p, i) => {
      array[i * 3] = p.color.r
      array[i * 3 + 1] = p.color.g
      array[i * 3 + 2] = p.color.b
    })
    return array
  }, [particlesData, particleCount])

  useEffect(() => {
    if (meshRef.current) {
      meshRef.current.instanceColor = new THREE.InstancedBufferAttribute(colorArray, 3)
      meshRef.current.instanceColor.needsUpdate = true
    }
  }, [colorArray])

  useFrame((state) => {
    if (!meshRef.current) return
    const time = state.clock.getElapsedTime()
    
    // Spread multiplier based on scrollProgress
    const spreadMultiplier = 0.5 + (scrollProgress * 1.5)
    
    // Convert mouse position to world space for interaction
    mouseVec.current.set(mousePosition.x, mousePosition.y)
    raycaster.current.setFromCamera(mouseVec.current, camera)
    
    // Point along the ray to repel particles
    const interactionPoint = new THREE.Vector3().copy(raycaster.current.ray.origin).add(raycaster.current.ray.direction.clone().multiplyScalar(15))

    particlesData.forEach((p, i) => {
      // Base drifting motion
      const driftX = Math.sin(time * p.speed + p.phase) * 0.5
      const driftY = Math.cos(time * p.speed * 0.8 + p.phase) * 0.5
      const driftZ = Math.sin(time * p.speed * 1.2 + p.phase) * 0.5
      
      const targetX = p.basePosition.x * spreadMultiplier + driftX
      const targetY = p.basePosition.y * spreadMultiplier + driftY
      const targetZ = p.basePosition.z * spreadMultiplier + driftZ
      
      p.position.set(targetX, targetY, targetZ)
      
      // Mouse repulsion
      const distToMouse = p.position.distanceTo(interactionPoint)
      if (distToMouse < 4) {
        const repulsionForce = (4 - distToMouse) * 0.5
        const dir = new THREE.Vector3().copy(p.position).sub(interactionPoint).normalize()
        p.position.add(dir.multiplyScalar(repulsionForce))
      }

      dummy.position.copy(p.position)
      dummy.scale.setScalar(p.size)
      dummy.updateMatrix()
      meshRef.current!.setMatrixAt(i, dummy.matrix)
    })
    
    meshRef.current.instanceMatrix.needsUpdate = true
  })

  // Custom shader modifications for depth fog
  const onBeforeCompile = (shader: any) => {
    shader.vertexShader = shader.vertexShader.replace(
      '#include <common>',
      `#include <common>
       varying float vDistance;`
    )
    shader.vertexShader = shader.vertexShader.replace(
      '#include <project_vertex>',
      `#include <project_vertex>
       vDistance = -mvPosition.z;`
    )
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <common>',
      `#include <common>
       varying float vDistance;`
    )
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <color_fragment>',
      `#include <color_fragment>
       float fogFactor = smoothstep(10.0, 40.0, vDistance);
       diffuseColor.a *= (1.0 - fogFactor);`
    )
  }

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, particleCount]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial 
        transparent 
        opacity={0.3} 
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        onBeforeCompile={onBeforeCompile}
      />
    </instancedMesh>
  )
}
