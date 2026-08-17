import { useState } from 'react'
import { motion } from 'framer-motion'
import SectionHeading from '../components/common/SectionHeading'
import ProcessStep from '../components/cards/ProcessStep'
import { analyticsProcess } from '../data/education'

const STEP_COLORS = ['#38BDF8', '#38BDF8', '#34D399', '#34D399', '#FBBF24']

function ProcessVisual({ activeIndex }) {
  const total = analyticsProcess.length
  const color = STEP_COLORS[activeIndex] ?? '#38BDF8'

  return (
    <div className="sticky top-32 hidden flex-col items-center gap-8 lg:flex">
      <div className="relative flex h-64 w-64 items-center justify-center">
        <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full -rotate-90">
          <circle cx="100" cy="100" r="86" fill="none" stroke="#A7B3C5" strokeOpacity="0.15" strokeWidth="2" />
          <motion.circle
            cx="100"
            cy="100"
            r="86"
            fill="none"
            stroke={color}
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={2 * Math.PI * 86}
            animate={{ strokeDashoffset: 2 * Math.PI * 86 * (1 - (activeIndex + 1) / total) }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          />
        </svg>

        <motion.div
          animate={{ rotate: activeIndex * 72, scale: 1 + activeIndex * 0.03 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex h-32 w-32 items-center justify-center rounded-3xl border border-ink-muted/15 bg-canvas-panel/70 shadow-glass backdrop-blur-xl"
        >
          <motion.span
            key={activeIndex}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="font-heading text-4xl font-bold"
            style={{ color }}
          >
            {analyticsProcess[activeIndex]?.step}
          </motion.span>
        </motion.div>
      </div>

      <p className="max-w-[220px] text-center text-sm text-ink-muted">
        Step {activeIndex + 1} of {total} &mdash; {analyticsProcess[activeIndex]?.title}
      </p>
    </div>
  )
}

export default function Process() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section id="process" className="relative py-24 sm:py-28" aria-label="Analytics process">
      <div className="container-shell">
        <SectionHeading
          label="Methodology"
          title="How I Approach a Problem"
          subtitle="A repeatable five-step approach I apply to any data or business analysis task."
          className="mb-14"
        />

        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <ProcessVisual activeIndex={activeIndex} />

          <div className="flex flex-col divide-y divide-ink-muted/10">
            {analyticsProcess.map((step, index) => (
              <ProcessStep
                key={step.id}
                step={step}
                isActive={activeIndex === index}
                onEnter={() => setActiveIndex(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
