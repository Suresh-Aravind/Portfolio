import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'

function WaveField({ count }) {
  const pointsRef = useRef(null)
  const basePositions = useMemo(() => {
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i += 1) {
      const x = (Math.random() - 0.5) * 9
      const y = (Math.random() - 0.5) * 4.5
      const z = (Math.random() - 0.5) * 3
      positions.set([x, y, z], i * 3)
    }
    return positions
  }, [count])

  const positions = useMemo(() => basePositions.slice(), [basePositions])

  useFrame((state) => {
    const time = state.clock.getElapsedTime()
    const geometry = pointsRef.current?.geometry
    if (!geometry) return
    const array = geometry.attributes.position.array
    for (let i = 0; i < count; i += 1) {
      const ix = i * 3
      const x = basePositions[ix]
      const z = basePositions[ix + 2]
      array[ix + 1] = basePositions[ix + 1] + Math.sin(time * 0.6 + x * 0.6 + z * 0.4) * 0.22
    }
    geometry.attributes.position.needsUpdate = true
    pointsRef.current.rotation.y = time * 0.02
  })

  return (
    <Points ref={pointsRef} positions={positions} stride={3} frustumCulled>
      <PointMaterial
        transparent
        color="#38BDF8"
        size={0.035}
        sizeAttenuation
        depthWrite={false}
        opacity={0.55}
      />
    </Points>
  )
}

export default function ParticleBackground({ density = 260, className = '' }) {
  return (
    <div className={className} aria-hidden="true">
      <Canvas
        dpr={[1, 1.4]}
        camera={{ position: [0, 0, 4.5], fov: 50 }}
        gl={{ antialias: false, alpha: true, powerPreference: 'low-power' }}
      >
        <WaveField count={density} />
      </Canvas>
    </div>
  )
}
