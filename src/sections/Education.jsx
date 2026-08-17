import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import SectionHeading from '../components/common/SectionHeading'
import GlassPanel from '../components/common/GlassPanel'
import { education } from '../data/education'

export default function Education() {
  return (
    <section id="education" className="relative overflow-hidden py-24 sm:py-28" aria-label="Education">
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-accent-blue/25 to-transparent"
        aria-hidden="true"
      />

      <div className="container-shell relative">
        <SectionHeading label="Education" title="Learning Journey" align="center" className="mb-14 items-center text-center" />

        <div className="mx-auto flex max-w-2xl flex-col gap-6">
          {education.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30, rotate: index % 2 === 0 ? -1.5 : 1.5 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
            >
              <GlassPanel className="relative p-7">
                <div
                  className="absolute -left-2 top-6 hidden h-4 w-4 rotate-45 border-b border-l border-ink-muted/15 bg-canvas-panel/60 sm:block"
                  aria-hidden="true"
                />
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent-blue/20 to-accent-emerald/20">
                    <GraduationCap className="h-6 w-6 text-accent-blue" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-heading text-lg font-semibold text-ink">{item.course}</p>
                    <p className="mt-1 text-sm text-ink-muted">{item.institution}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-accent-blue/15 px-3 py-1 text-xs font-semibold text-accent-blue">
                        {item.duration}
                      </span>
                      <span className="rounded-full border border-ink-muted/15 px-3 py-1 text-xs font-medium text-ink-muted">
                        {item.status}
                      </span>
                    </div>
                  </div>
                </div>

                {item.areas.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2 border-t border-ink-muted/10 pt-5">
                    {item.areas.map((area) => (
                      <span
                        key={area}
                        className="rounded-full border border-ink-muted/15 px-3 py-1 text-xs font-medium text-ink-muted"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                )}
              </GlassPanel>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
