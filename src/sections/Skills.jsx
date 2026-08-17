import { motion } from 'framer-motion'
import { BarChart3, BriefcaseBusiness, Code2, Users } from 'lucide-react'
import SectionHeading from '../components/common/SectionHeading'
import { skillClusters } from '../data/skills'

const clusterMeta = {
  analytics: {
    icon: BarChart3,
    description: 'Cleaning, modelling and visualising data so patterns are easy to understand.',
    accent: 'text-sky-300 bg-sky-300/10 border-sky-300/15',
  },
  'business-analysis': {
    icon: BriefcaseBusiness,
    description: 'Connecting stakeholder needs to clear requirements and practical workflows.',
    accent: 'text-emerald-300 bg-emerald-300/10 border-emerald-300/15',
  },
  development: {
    icon: Code2,
    description: 'Building reliable interfaces and systems that put analysis into practice.',
    accent: 'text-cyan-200 bg-cyan-200/10 border-cyan-200/15',
  },
  professional: {
    icon: Users,
    description: 'Working clearly with people, priorities and decisions from brief to delivery.',
    accent: 'text-slate-200 bg-white/[0.05] border-white/10',
  },
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-28" aria-label="Skills and expertise">
      <div className="container-shell">
        <SectionHeading
          label="Skills"
          title="A practical toolkit for data and business problems"
          subtitle="Technical capability is paired with the communication and process thinking needed to make the work useful."
          className="mb-12"
        />

        <div className="grid gap-5 md:grid-cols-2">
          {skillClusters.map((cluster, index) => {
            const meta = clusterMeta[cluster.id]
            const Icon = meta.icon

            return (
              <motion.article
                key={cluster.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                className="surface-card p-6 sm:p-7"
              >
                <div className="flex items-start gap-4">
                  <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${meta.accent}`}>
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-white">{cluster.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-400">{meta.description}</p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {cluster.skills.map((skill) => (
                    <span key={skill} className="skill-chip">{skill}</span>
                  ))}
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
