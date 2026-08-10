import { useRef } from 'react'
import { useSpring, animated } from '@react-spring/web'
import { cn } from '../../utils/cn'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const variants = {
  primary:
    'bg-gradient-to-r from-violet-500 via-accent-blue to-cyan-400 text-white font-semibold shadow-[0_10px_30px_-10px_rgba(56,189,248,0.62)] hover:brightness-110 active:scale-[0.98]',
  secondary:
    'border border-white/15 bg-white/[0.04] text-ink font-medium backdrop-blur-md hover:border-accent-blue/60 hover:bg-white/[0.08] active:scale-[0.98]',
  ghost: 'text-ink-muted hover:text-ink',
}

export default function MagneticButton({
  as: Tag = 'button',
  children,
  variant = 'primary',
  className,
  strength = 18,
  ...rest
}) {
  const ref = useRef(null)
  const reducedMotion = useReducedMotion()
  const [style, api] = useSpring(() => ({
    x: 0,
    y: 0,
    config: { mass: 1, tension: 300, friction: 22 },
  }))

  const handleMove = (event) => {
    if (reducedMotion) return
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const relX = (event.clientX - rect.left - rect.width / 2) / rect.width
    const relY = (event.clientY - rect.top - rect.height / 2) / rect.height
    api.start({ x: relX * strength, y: relY * strength })
  }

  const handleLeave = () => {
    api.start({ x: 0, y: 0 })
  }

  return (
    <animated.div
      style={{ x: reducedMotion ? 0 : style.x, y: reducedMotion ? 0 : style.y, display: 'inline-block' }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <Tag
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm transition-colors duration-200',
          variants[variant],
          className
        )}
        {...rest}
      >
        {children}
      </Tag>
    </animated.div>
  )
}
