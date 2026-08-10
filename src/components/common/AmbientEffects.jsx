import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const particles = [
  { left: '8%', top: '18%', delay: '0s', duration: '9s' },
  { left: '21%', top: '72%', delay: '-3s', duration: '12s' },
  { left: '43%', top: '28%', delay: '-6s', duration: '10s' },
  { left: '66%', top: '68%', delay: '-2s', duration: '13s' },
  { left: '82%', top: '16%', delay: '-8s', duration: '11s' },
  { left: '93%', top: '54%', delay: '-4s', duration: '9s' },
]

export default function AmbientEffects() {
  const spotlightRef = useRef(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) return undefined

    let frame
    const handlePointerMove = (event) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        if (!spotlightRef.current) return
        spotlightRef.current.style.setProperty('--pointer-x', `${event.clientX}px`)
        spotlightRef.current.style.setProperty('--pointer-y', `${event.clientY}px`)
      })
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      cancelAnimationFrame(frame)
    }
  }, [reducedMotion])

  return (
    <div className="ambient-scene" aria-hidden="true">
      <div className="ambient-scene__grid" />
      <div className="ambient-scene__aurora ambient-scene__aurora--one" />
      <div className="ambient-scene__aurora ambient-scene__aurora--two" />
      <div ref={spotlightRef} className="ambient-scene__spotlight" />
      <div className="ambient-scene__particles">
        {particles.map((particle, index) => (
          <span
            key={index}
            style={{
              left: particle.left,
              top: particle.top,
              animationDelay: particle.delay,
              animationDuration: particle.duration,
            }}
          />
        ))}
      </div>
      <div className="ambient-scene__noise" />
    </div>
  )
}
