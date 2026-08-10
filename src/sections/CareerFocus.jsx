import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useSpring, animated, to } from '@react-spring/web'
import { ClipboardList, LayoutDashboard, LineChart } from 'lucide-react'
import SectionHeading from '../components/common/SectionHeading'
import GlassPanel from '../components/common/GlassPanel'
import { careerFocus } from '../data/skills'
import { useReducedMotion } from '../hooks/useReducedMotion'

const ICONS = { LineChart, LayoutDashboard, ClipboardList }

function FocusPanel({ panel, index }) {
  const ref = useRef(null)
  const [expanded, setExpanded] = useState(false)
  const reducedMotion = useReducedMotion()
  const [style, api] = useSpring(() => ({
    rx: 0,
    ry: 0,
    config: { mass: 1, tension: 220, friction: 22 },
  }))
  const Icon = ICONS[panel.icon]

  const handleMove = (event) => {
    if (reducedMotion) return
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    api.start({ rx: py * -6, ry: px * 8 })
  }

  const handleLeave = () => {
    api.start({ rx: 0, ry: 0 })
    setExpanded(false)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
    >
      <animated.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseEnter={() => setExpanded(true)}
        onMouseLeave={handleLeave}
        style={{
          transform: reducedMotion
            ? 'none'
            : to([style.rx, style.ry], (rx, ry) => `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`),
          transformStyle: 'preserve-3d',
        }}
        className="h-full"
      >
        <GlassPanel className="flex h-full flex-col gap-5 p-7">
          <div className="flex items-center justify-between">
            <span className="font-heading text-4xl font-bold text-ink-muted/30">{panel.number}</span>
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-accent-blue/20 to-accent-emerald/20">
              <Icon className="h-5 w-5 text-accent-blue" aria-hidden="true" />
            </div>
          </div>

          <h3 className="font-heading text-xl font-semibold text-ink">{panel.title}</h3>
          <p className="text-sm leading-relaxed text-ink-muted">{panel.description}</p>

          <div className="mt-auto pt-2">
            <div className="mb-3 h-1 w-full overflow-hidden rounded-full bg-ink/5">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-accent-blue to-accent-emerald"
                initial={{ width: '20%' }}
                animate={{ width: expanded ? '100%' : '20%' }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {panel.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-ink-muted/15 px-3 py-1 text-xs font-medium text-ink-muted"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </GlassPanel>
      </animated.div>
    </motion.div>
  )
}

export default function CareerFocus() {
  return (
    <section id="career-focus" className="relative py-24 sm:py-28" aria-label="Career focus">
      <div className="container-shell">
        <SectionHeading label="Career Focus" title="Where I Create Value" align="left" className="mb-14" />

        <div className="grid gap-6 md:grid-cols-3">
          {careerFocus.map((panel, index) => (
            <FocusPanel key={panel.id} panel={panel} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
