import { useRef } from 'react'
import { useSpring, animated, to } from '@react-spring/web'
import GlassPanel from '../common/GlassPanel'
import { cn } from '../../utils/cn'

export default function HeroCard({ label, value, icon: Icon, className, children, onHoverStart, onHoverEnd, delay = 0 }) {
  const ref = useRef(null)
  const [style, api] = useSpring(() => ({
    rx: 0,
    ry: 0,
    scale: 1,
    config: { mass: 1, tension: 260, friction: 20 },
  }))

  const handleMove = (event) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    api.start({ rx: py * -10, ry: px * 12, scale: 1.03 })
  }

  const handleLeave = () => {
    api.start({ rx: 0, ry: 0, scale: 1 })
    onHoverEnd?.()
  }

  return (
    <animated.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseEnter={onHoverStart}
      onMouseLeave={handleLeave}
      style={{
        transform: to(
          [style.rx, style.ry, style.scale],
          (rx, ry, scale) => `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg) scale(${scale})`
        ),
        transformStyle: 'preserve-3d',
        animationDelay: `${delay}ms`,
      }}
      className={cn('animate-fade-up', className)}
    >
      <GlassPanel className="h-full p-5">
        {label && (
          <p className="font-heading text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-ink-muted">
            {label}
          </p>
        )}
        {value && (
          <p className="mt-2 flex items-center gap-2 font-heading text-lg font-semibold text-ink">
            {Icon && <Icon className="h-4 w-4 text-accent-blue" aria-hidden="true" />}
            {value}
          </p>
        )}
        {children}
      </GlassPanel>
    </animated.div>
  )
}
