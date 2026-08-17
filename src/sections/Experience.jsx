import { motion } from 'framer-motion'
import { BriefcaseBusiness, CheckCircle2 } from 'lucide-react'
import SectionHeading from '../components/common/SectionHeading'
import { experience } from '../data/experience'

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-28" aria-label="Project experience">
      <div className="container-shell grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
        <SectionHeading
          label="Experience"
          title="Applied work in real workflows"
          subtitle="Hands-on experience translating administrative requirements into a structured digital system."
        />

        <div className="space-y-5">
          {experience.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              className="surface-card p-6 sm:p-8"
            >
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-300/15 bg-sky-300/10 text-sky-300">
                    <BriefcaseBusiness className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-heading text-xl font-semibold text-white">{item.role}</h3>
                    <p className="mt-1 text-sm text-slate-400">{item.organisation}</p>
                  </div>
                </div>
                {item.period && <span className="shrink-0 rounded-full border border-white/10 px-3 py-1.5 text-xs font-medium text-slate-300">{item.period}</span>}
              </div>

              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {item.responsibilities.map((point) => (
                  <li key={point} className="flex gap-3 text-sm leading-6 text-slate-300">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                {item.tags.map((tag) => <span key={tag} className="skill-chip">{tag}</span>)}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
