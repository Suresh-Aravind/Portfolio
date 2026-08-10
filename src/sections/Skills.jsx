import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import SectionHeading from '../components/common/SectionHeading'
import GlassPanel from '../components/common/GlassPanel'
import { skillClusters } from '../data/skills'
import { useIsDesktop } from '../hooks/useMediaQuery'
import { cn } from '../utils/cn'

const CLUSTER_EXPLANATIONS = {
  analytics: 'Turning raw numbers into clean, explainable data stories.',
  'business-analysis': 'Connecting stakeholder needs to workable solutions.',
  development: 'Building the systems that put analysis into practice.',
  professional: 'The habits that make analysis land with real teams.',
}

function polarPosition(angleDeg, radius) {
  const angle = (angleDeg * Math.PI) / 180
  return {
    left: `${50 + radius * Math.cos(angle)}%`,
    top: `${50 + radius * Math.sin(angle)}%`,
  }
}

function DesktopSkillMap() {
  const [activeCluster, setActiveCluster] = useState(null)

  return (
    <div className="relative mx-auto hidden aspect-square max-w-3xl lg:block">
      <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
        {skillClusters.map((cluster) => {
          const pos = polarPosition(cluster.angle, 38)
          const isActive = activeCluster === cluster.id
          return (
            <line
              key={cluster.id}
              x1="50%"
              y1="50%"
              x2={pos.left}
              y2={pos.top}
              stroke={cluster.color}
              strokeWidth={isActive ? 2 : 1}
              opacity={isActive ? 0.65 : 0.18}
              style={{ transition: 'opacity 220ms ease, stroke-width 220ms ease' }}
            />
          )
        })}
      </svg>

      <div className="absolute left-1/2 top-1/2 flex h-40 w-40 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-ink-muted/20 bg-base-panel/80 p-4 text-center shadow-glass backdrop-blur-xl">
        <p className="font-heading text-sm font-semibold leading-tight text-ink">
          Data <span className="text-accent-blue">+</span> Business <span className="text-accent-emerald">+</span>{' '}
          Technology
        </p>
        <AnimatePresence mode="wait">
          <motion.p
            key={activeCluster ?? 'default'}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="mt-2 text-[0.65rem] leading-snug text-ink-muted"
          >
            {activeCluster
              ? CLUSTER_EXPLANATIONS[activeCluster]
              : 'Hover a cluster to explore how these skills connect.'}
          </motion.p>
        </AnimatePresence>
      </div>

      {skillClusters.map((cluster) => {
        const pos = polarPosition(cluster.angle, 38)
        const isActive = activeCluster === cluster.id
        return (
          <div
            key={cluster.id}
            className="absolute w-56 -translate-x-1/2 -translate-y-1/2"
            style={{ left: pos.left, top: pos.top }}
            onMouseEnter={() => setActiveCluster(cluster.id)}
            onMouseLeave={() => setActiveCluster(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              animate={{ scale: isActive ? 1.04 : 1 }}
            >
              <GlassPanel
                className="p-4"
                style={{ borderColor: isActive ? `${cluster.color}66` : undefined }}
              >
                <p className="font-heading text-sm font-semibold" style={{ color: cluster.color }}>
                  {cluster.title}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {cluster.skills.map((skill) => (
                    <span
                      key={skill}
                      className={cn(
                        'rounded-full border px-2.5 py-1 text-[0.65rem] font-medium transition-colors duration-200',
                        isActive
                          ? 'border-transparent bg-ink/10 text-ink'
                          : 'border-ink-muted/15 text-ink-muted'
                      )}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </GlassPanel>
            </motion.div>
          </div>
        )
      })}
    </div>
  )
}

function MobileAccordion() {
  const [openId, setOpenId] = useState(skillClusters[0].id)

  return (
    <div className="flex flex-col gap-3 lg:hidden">
      {skillClusters.map((cluster) => {
        const isOpen = openId === cluster.id
        return (
          <GlassPanel key={cluster.id} className="overflow-hidden">
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : cluster.id)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between px-5 py-4 text-left"
            >
              <span className="font-heading text-base font-semibold" style={{ color: cluster.color }}>
                {cluster.title}
              </span>
              <ChevronDown
                className={cn('h-5 w-5 text-ink-muted transition-transform duration-300', isOpen && 'rotate-180')}
                aria-hidden="true"
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="px-5 pb-5">
                    <p className="mb-3 text-xs text-ink-muted">{CLUSTER_EXPLANATIONS[cluster.id]}</p>
                    <div className="flex flex-wrap gap-2">
                      {cluster.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-ink-muted/15 px-3 py-1 text-xs font-medium text-ink-muted"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </GlassPanel>
        )
      })}
    </div>
  )
}

export default function Skills() {
  const isDesktop = useIsDesktop()

  return (
    <section id="expertise" className="relative py-24 sm:py-28" aria-label="Expertise map">
      <div className="container-shell">
        <SectionHeading
          label="Skills"
          title="Expertise Map"
          subtitle="Four connected clusters that describe how I work: analytics, business analysis, development and the professional habits that tie them together."
          align="center"
          className="mb-14 items-center text-center"
        />

        {isDesktop ? <DesktopSkillMap /> : <MobileAccordion />}
      </div>
    </section>
  )
}
