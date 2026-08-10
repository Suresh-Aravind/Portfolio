import { useRef } from 'react'
import { animated, to, useSpring } from '@react-spring/web'
import { BarChart3, MapPin, TrendingUp } from 'lucide-react'
import { personal } from '../../data/personal'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export default function ProfileCard() {
  const cardRef = useRef(null)
  const reducedMotion = useReducedMotion()
  const [style, api] = useSpring(() => ({
    rx: 0,
    ry: 0,
    glowX: 50,
    glowY: 35,
    config: { mass: 1, tension: 180, friction: 24 },
  }))

  const handleMove = (event) => {
    if (reducedMotion) return
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    const x = (event.clientX - rect.left) / rect.width
    const y = (event.clientY - rect.top) / rect.height
    api.start({ rx: (0.5 - y) * 5, ry: (x - 0.5) * 6, glowX: x * 100, glowY: y * 100 })
  }

  const reset = () => api.start({ rx: 0, ry: 0, glowX: 50, glowY: 35 })

  return (
    <animated.article
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{
        transform: reducedMotion
          ? 'none'
          : to([style.rx, style.ry], (rx, ry) => `perspective(1100px) rotateX(${rx}deg) rotateY(${ry}deg)`),
        transformStyle: 'preserve-3d',
      }}
      className="relative mx-auto w-full max-w-[430px] rounded-[2rem] bg-gradient-to-br from-violet-500/70 via-accent-blue/45 to-accent-emerald/45 p-px shadow-[0_30px_100px_-35px_rgba(56,189,248,0.55)]"
    >
      <div className="relative overflow-hidden rounded-[calc(2rem-1px)] border border-white/[0.08] bg-slate-950/90 p-5 backdrop-blur-2xl sm:p-6">
        <animated.div
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            background: to(
              [style.glowX, style.glowY],
              (x, y) => `radial-gradient(circle at ${x}% ${y}%, rgba(56,189,248,0.2), transparent 38%)`
            ),
          }}
        />

        <div className="relative z-10 flex items-center justify-between">
          <span className="inline-flex items-center gap-2 rounded-full border border-accent-emerald/25 bg-accent-emerald/10 px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-wider text-accent-emerald">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-emerald" />
            Available
          </span>
          <span className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted">Portfolio 2026</span>
        </div>

        <div className="relative z-10 mt-5 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-violet-500/15 via-accent-blue/10 to-accent-emerald/10 p-5">
          {personal.profileImage ? (
            <img
              src={personal.profileImage}
              alt={`Portrait of ${personal.shortName}`}
              className="aspect-[4/3] w-full rounded-2xl object-contain object-center"
            />
          ) : (
            <div className="hologram-stage relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl border border-accent-blue/25 bg-slate-950/75">
              <div className="hologram-stage__beam" />
              <div className="hologram-stage__scan" />
              <div className="hologram-orbit hologram-orbit--outer">
                <span className="hologram-node hologram-node--sql">SQL</span>
                <span className="hologram-node hologram-node--python">PY</span>
              </div>
              <div className="hologram-orbit hologram-orbit--inner">
                <span className="hologram-node hologram-node--bi">BI</span>
                <span className="hologram-node hologram-node--ai">AI</span>
              </div>
              <div className="hologram-core">
                <span className="hologram-core__echo" aria-hidden="true">{personal.initials}</span>
                <span className="hologram-core__text">{personal.initials}</span>
              </div>
              <div className="hologram-stage__status">
                <span />
                Data signal online
              </div>
            </div>
          )}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-slate-950/65 to-transparent" />
        </div>

        <div className="relative z-10 mt-6">
          <h2 className="font-heading text-2xl font-bold text-ink">{personal.shortName}</h2>
          <p className="mt-1 text-sm font-medium text-accent-blue">Data &amp; Business Analyst</p>
          <p className="mt-3 flex items-center gap-2 text-sm text-ink-muted">
            <MapPin className="h-4 w-4 text-accent-emerald" aria-hidden="true" />
            Tirunelveli, India
          </p>
        </div>

        <div className="relative z-10 mt-6 grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.04] p-3">
            <TrendingUp className="h-4 w-4 text-accent-emerald" aria-hidden="true" />
            <p className="mt-3 text-xs text-ink-muted">Core focus</p>
            <p className="mt-1 font-heading text-sm font-semibold text-ink">Business Intelligence</p>
          </div>
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.04] p-3">
            <BarChart3 className="h-4 w-4 text-violet-400" aria-hidden="true" />
            <p className="mt-3 text-xs text-ink-muted">Primary tool</p>
            <p className="mt-1 font-heading text-sm font-semibold text-ink">Power BI</p>
          </div>
        </div>
      </div>
    </animated.article>
  )
}
