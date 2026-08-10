import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Line, PointMaterial, Points } from '@react-three/drei'
import * as THREE from 'three'
import { useIsMobile } from '../../hooks/useMediaQuery'
import { useReducedMotion } from '../../hooks/useReducedMotion'

function buildPoints(count) {
  const positions = new Float32Array(count * 3)
  for (let index = 0; index < count; index += 1) {
    const seed = index + 1
    positions[index * 3] = Math.sin(seed * 12.9898) * 4.7
    positions[index * 3 + 1] = Math.cos(seed * 8.233) * 2.8
    positions[index * 3 + 2] = Math.sin(seed * 4.117) * 2.4
  }
  return positions
}

function Network({ count, active, reducedMotion }) {
  const groupRef = useRef(null)
  const pointsRef = useRef(null)
  const positions = useMemo(() => buildPoints(count), [count])
  const connections = useMemo(() => {
    const lines = []
    const vectorAt = (index) => new THREE.Vector3(positions[index * 3], positions[index * 3 + 1], positions[index * 3 + 2])
    for (let index = 0; index < Math.min(count - 5, 24); index += 3) {
      lines.push([vectorAt(index), vectorAt(index + 4)])
    }
    return lines
  }, [count, positions])

  useFrame((state, delta) => {
    if (!active || reducedMotion) return
    const elapsed = state.clock.getElapsedTime()
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.025
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, state.pointer.y * 0.05, 0.025)
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, state.pointer.x * 0.12, 0.025)
    }
    if (pointsRef.current) pointsRef.current.rotation.z = Math.sin(elapsed * 0.12) * 0.04
  })

  return (
    <group ref={groupRef}>
      <Points ref={pointsRef} positions={positions} stride={3} frustumCulled>
        <PointMaterial transparent color="#67E8F9" size={0.035} sizeAttenuation depthWrite={false} opacity={0.6} />
      </Points>
      {connections.map((points, index) => (
        <Line
          key={index}
          points={points}
          color={index % 2 === 0 ? '#8B5CF6' : '#38BDF8'}
          transparent
          opacity={0.13}
          lineWidth={0.45}
        />
      ))}
      <Float speed={0.55} rotationIntensity={0.12} floatIntensity={0.22}>
        <mesh position={[2.35, 0.25, -0.5]} rotation={[0.65, 0.2, 0.25]}>
          <torusGeometry args={[1.12, 0.018, 8, 96]} />
          <meshBasicMaterial color="#8B5CF6" transparent opacity={0.3} />
        </mesh>
        <mesh position={[2.35, 0.25, -0.5]}>
          <icosahedronGeometry args={[0.72, 1]} />
          <meshBasicMaterial color="#38BDF8" transparent opacity={0.1} wireframe />
        </mesh>
      </Float>
      <Float speed={0.45} rotationIntensity={0.1} floatIntensity={0.16}>
        <mesh position={[-3.35, -1.45, -1.5]} rotation={[1.15, 0.5, 0.15]}>
          <torusGeometry args={[0.62, 0.012, 8, 80]} />
          <meshBasicMaterial color="#34D399" transparent opacity={0.2} />
        </mesh>
      </Float>
    </group>
  )
}

export default function HeroCanvas() {
  const isMobile = useIsMobile()
  const reducedMotion = useReducedMotion()
  const [active, setActive] = useState(() => !document.hidden)

  useEffect(() => {
    const update = () => setActive(!document.hidden)
    document.addEventListener('visibilitychange', update)
    return () => document.removeEventListener('visibilitychange', update)
  }, [])

  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <Canvas
        dpr={isMobile ? 1 : [1, 1.35]}
        camera={{ position: [0, 0, 6.2], fov: 48 }}
        gl={{ alpha: true, antialias: !isMobile, powerPreference: 'low-power' }}
        frameloop={!active || reducedMotion ? 'demand' : 'always'}
      >
        <Network count={isMobile ? 42 : 84} active={active} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  )
}
