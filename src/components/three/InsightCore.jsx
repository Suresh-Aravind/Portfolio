import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Line } from '@react-three/drei'
import { animated, useSpring } from '@react-spring/three'
import * as THREE from 'three'

const RING_CONFIG = [
  { radius: 1.9, tube: 0.012, color: '#38BDF8', tilt: [1.1, 0.3, 0] },
  { radius: 1.5, tube: 0.01, color: '#34D399', tilt: [0.4, 1.2, 0.2] },
  { radius: 1.15, tube: 0.012, color: '#FBBF24', tilt: [0.9, -0.6, 0.4] },
]

function useNodePositions(count, radius) {
  return useMemo(() => {
    const points = []
    for (let i = 0; i < count; i += 1) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count)
      const theta = Math.PI * (1 + Math.sqrt(5)) * i
      const x = radius * Math.sin(phi) * Math.cos(theta)
      const y = radius * Math.sin(phi) * Math.sin(theta)
      const z = radius * Math.cos(phi)
      points.push(new THREE.Vector3(x, y, z))
    }
    return points
  }, [count, radius])
}

function ConnectingLines({ points, color }) {
  const segments = useMemo(() => {
    const pairs = []
    for (let i = 0; i < points.length; i += 1) {
      const next = points[(i + 2) % points.length]
      pairs.push([points[i], next])
    }
    return pairs
  }, [points])

  return (
    <>
      {segments.map((segment, index) => (
        <Line key={index} points={segment} color={color} transparent opacity={0.18} lineWidth={0.6} />
      ))}
    </>
  )
}

function DataNodes({ points }) {
  return (
    <>
      {points.map((point, index) => (
        <mesh key={index} position={point}>
          <boxGeometry args={[0.05, 0.05, 0.05]} />
          <meshStandardMaterial
            color={index % 3 === 0 ? '#38BDF8' : index % 3 === 1 ? '#34D399' : '#FBBF24'}
            emissive={index % 3 === 0 ? '#38BDF8' : index % 3 === 1 ? '#34D399' : '#FBBF24'}
            emissiveIntensity={0.4}
            roughness={0.35}
            metalness={0.2}
          />
        </mesh>
      ))}
    </>
  )
}

function Rings({ morph }) {
  return RING_CONFIG.map((ring, index) => (
    <animated.mesh
      key={ring.color}
      rotation={ring.tilt}
      scale={morph.to((m) => 1 + m * 0.05 * (index + 1))}
    >
      <torusGeometry args={[ring.radius, ring.tube, 8, 96]} />
      <meshPhysicalMaterial
        color={ring.color}
        transparent
        opacity={0.5}
        roughness={0.2}
        metalness={0.1}
        transmission={0.4}
        thickness={0.4}
      />
    </animated.mesh>
  ))
}

function CoreGroup({ scrollProgress, hoverIntensity, pointerRef }) {
  const groupRef = useRef(null)
  const innerRef = useRef(null)
  const nodePoints = useNodePositions(14, 1.35)

  const { morph, coreScale } = useSpring({
    morph: hoverIntensity,
    coreScale: 1 + scrollProgress * 0.18 + hoverIntensity * 0.06,
    config: { mass: 1, tension: 120, friction: 26 },
  })

  useFrame((state, delta) => {
    const pointer = pointerRef.current
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.12
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, pointer.y * 0.25, 0.04)
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, pointer.x * -0.15, 0.04)
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, pointer.x * 0.25, 0.03)
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.2
    }
  })

  return (
    <animated.group ref={groupRef} scale={coreScale}>
      <Float speed={1.2} rotationIntensity={0.25} floatIntensity={0.6}>
        <group ref={innerRef}>
          <Rings morph={morph} />
          <DataNodes points={nodePoints} />
          <ConnectingLines points={nodePoints} color="#CBD5E1" />
          <mesh scale={1.7} rotation={[0.45, 0.2, 0.35]}>
            <octahedronGeometry args={[0.62, 1]} />
            <meshBasicMaterial color="#38BDF8" transparent opacity={0.06} wireframe />
          </mesh>
          <mesh>
            <sphereGeometry args={[0.19, 32, 32]} />
            <meshStandardMaterial
              color="#F8FAFC"
              emissive="#38BDF8"
              emissiveIntensity={2.2}
              roughness={0.2}
              metalness={0.1}
            />
          </mesh>
          <pointLight color="#38BDF8" intensity={0.85} distance={3.8} />
          <mesh>
            <icosahedronGeometry args={[0.42, 0]} />
            <meshPhysicalMaterial
              color="#F8FAFC"
              transparent
              opacity={0.14}
              roughness={0.1}
              metalness={0.3}
              transmission={0.6}
              thickness={0.6}
              wireframe
            />
          </mesh>
        </group>
      </Float>
    </animated.group>
  )
}

function SceneLights() {
  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 4, 5]} intensity={1.1} color="#F8FAFC" />
      <pointLight position={[-3, -2, -4]} intensity={0.6} color="#38BDF8" />
      <pointLight position={[2, -3, 2]} intensity={0.35} color="#34D399" />
    </>
  )
}

export default function InsightCore({ scrollProgress = 0, hoverIntensity = 0, pointer, className = '' }) {
  const fallbackPointer = useRef({ x: 0, y: 0 })
  const pointerRef = pointer ?? fallbackPointer

  return (
    <div className={className} aria-hidden="true">
      <Canvas
        dpr={[1, 1.6]}
        camera={{ position: [0, 0, 5.2], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <SceneLights />
        <CoreGroup scrollProgress={scrollProgress} hoverIntensity={hoverIntensity} pointerRef={pointerRef} />
      </Canvas>
    </div>
  )
}
