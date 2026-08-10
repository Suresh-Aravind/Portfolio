import { lazy, Suspense, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { personal } from '../data/personal'
import { scrollToSection } from '../utils/scrollTo'
import AvailabilityBadge from '../components/hero/AvailabilityBadge'
import CTAButtons from '../components/hero/CTAButtons'
import ProfileCard from '../components/hero/ProfileCard'
import StatItem from '../components/hero/StatItem'
import ThreeFallback from '../components/three/ThreeFallback'
import { useReducedMotion } from '../hooks/useReducedMotion'

const HeroCanvas = lazy(() => import('../components/hero/HeroCanvas'))

const headingWords = ['Data', 'made']

export default function Hero() {
  const reducedMotion = useReducedMotion()
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    if (reducedMotion) return undefined
    const interval = window.setInterval(
      () => setRoleIndex((current) => (current + 1) % personal.roles.length),
      2600
    )
    return () => window.clearInterval(interval)
  }, [reducedMotion])

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pb-16 pt-28 sm:pb-20 sm:pt-32"
      aria-label="Introduction"
    >
      <Suspense fallback={<ThreeFallback className="pointer-events-none absolute inset-0 opacity-30" />}>
        <HeroCanvas />
      </Suspense>
      <div className="hero-grid-floor" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_76%_28%,rgba(14,165,233,0.15),transparent_30%),radial-gradient(circle_at_14%_70%,rgba(20,184,166,0.12),transparent_34%),linear-gradient(90deg,rgba(2,6,23,0.64),rgba(2,6,23,0.14)_55%,rgba(2,6,23,0.5))]" />

      <div className="container-shell relative z-10 grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
        <div className="flex flex-col items-start">
          <AvailabilityBadge />

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="mt-7 font-heading text-xs font-semibold uppercase tracking-[0.3em] text-sky-300"
          >
            {personal.shortName} / Data &amp; Business Analyst
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14 }}
            className="mt-4 flex min-h-7 items-center gap-3"
            aria-live="polite"
          >
            <span className="h-px w-8 bg-gradient-to-r from-accent-emerald to-accent-blue" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-ink-muted">Currently exploring</span>
            <span className="relative min-w-[11rem] overflow-hidden font-heading text-sm font-semibold text-accent-blue sm:min-w-[15rem]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={personal.roles[roleIndex]}
                  initial={reducedMotion ? false : { opacity: 0, y: 12, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -12, filter: 'blur(6px)' }}
                  transition={{ duration: 0.35 }}
                  className="block"
                >
                  {personal.roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.div>

          <h1 className="mt-4 text-balance font-heading text-5xl font-bold leading-[0.96] tracking-[-0.045em] text-ink sm:text-6xl lg:text-[5.4rem]">
            <span className="block overflow-hidden pb-2">
              {headingWords.map((word, index) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, y: 48 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.16 + index * 0.09, ease: [0.16, 1, 0.3, 1] }}
                  className="mr-[0.2em] inline-block"
                >
                  {word}
                </motion.span>
              ))}
            </span>
            <motion.span
              initial={{ opacity: 0, y: 42 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="hero-title-3d block pb-3"
            >
              <span className="hero-title-3d__depth" aria-hidden="true">decisive.</span>
              <span className="hero-gradient-text relative z-10 block">decisive.</span>
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.46 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg"
          >
            I transform complex data into clear dashboards, actionable business insights and practical decisions using{' '}
            <span className="font-semibold text-ink">Power BI, SQL, Python and R</span>.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.56 }}
            className="mt-8 w-full sm:w-auto"
          >
            <CTAButtons />
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.66 }}
            className="mt-10 grid w-full max-w-2xl grid-cols-1 gap-4 rounded-2xl border border-white/[0.08] bg-slate-950/45 p-4 backdrop-blur-xl sm:grid-cols-3 sm:p-5"
          >
            <StatItem label="Focus" value="Business Intelligence" />
            <StatItem label="Degree" value="B.Tech AI & DS" />
            <StatItem label="Tools" value="Power BI · SQL · Python" />
          </motion.dl>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 28, scale: 0.98 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <div className="hero-card-aura pointer-events-none absolute -inset-16 rounded-full" />
          <ProfileCard />
        </motion.div>
      </div>

      <motion.button
        type="button"
        onClick={() => scrollToSection('profile')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 5, 0] }}
        transition={{ opacity: { delay: 1, duration: 0.5 }, y: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' } }}
        className="absolute bottom-5 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-1 text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-ink-muted transition-colors hover:text-accent-blue sm:flex"
        aria-label="Scroll to About section"
      >
        Scroll
        <ChevronDown className="h-4 w-4" aria-hidden="true" />
      </motion.button>
    </section>
  )
}
