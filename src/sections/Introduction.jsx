import { motion } from 'framer-motion'
import { ArrowUpRight, CheckCircle2 } from 'lucide-react'
import SectionHeading from '../components/common/SectionHeading'
import { personal } from '../data/personal'

export default function Introduction() {
  return (
    <section id="profile" className="relative py-24 sm:py-28" aria-label="About Suresh Aravind R">
      <div className="container-shell grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
        <div>
          <SectionHeading
            label="About"
            title="Curious about the question behind the numbers"
            subtitle="I combine analytical thinking, business context and practical development skills."
          />
          <a
            href={personal.social.linkedin}
            target="_blank"
            rel="noreferrer"
            className="button-quiet mt-7"
          >
            View LinkedIn profile
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.55 }}
          className="surface-card p-6 sm:p-8"
        >
          <div className="space-y-5 text-base leading-7 text-slate-300">
            {personal.introduction.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>

          <blockquote className="mt-7 rounded-2xl border border-sky-300/15 bg-sky-300/[0.055] p-5 font-heading text-lg leading-7 text-white sm:text-xl">
            “{personal.valueStatement}”
          </blockquote>

          <dl className="mt-7 grid gap-x-6 gap-y-5 border-t border-white/10 pt-6 sm:grid-cols-2">
            {personal.infoGrid.map((item) => (
              <div key={item.label} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">{item.label}</dt>
                  <dd className="mt-1 text-sm text-slate-200">{item.value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  )
}
