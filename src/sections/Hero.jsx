import { motion } from 'framer-motion'
import { ArrowUpRight, BarChart3, Database, MapPin } from 'lucide-react'
import { dashboards } from '../data/dashboards'
import { personal } from '../data/personal'
import CTAButtons from '../components/hero/CTAButtons'
import { scrollToSection } from '../utils/scrollTo'

const featuredDashboard = dashboards[1]

const proofPoints = [
  { value: '3', label: 'Power BI dashboards' },
  { value: '8', label: 'Project case studies' },
  { value: '2027', label: 'B.Tech graduation' },
]

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pb-20 pt-32 sm:pb-24 sm:pt-36 lg:pb-28 lg:pt-44" aria-label="Introduction">
      <div className="hero-glow hero-glow--one" aria-hidden="true" />
      <div className="hero-glow hero-glow--two" aria-hidden="true" />

      <div className="container-shell relative grid items-center gap-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/[0.07] px-3.5 py-2 text-xs font-semibold text-emerald-200">
            <span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_0_4px_rgba(110,231,183,0.1)]" aria-hidden="true" />
            {personal.availability}
          </div>

          <p className="mt-7 text-sm font-semibold uppercase tracking-[0.16em] text-sky-300">
            {personal.shortName} · Data Analyst / BI Developer
          </p>

          <h1 className="mt-5 text-balance font-heading text-5xl font-semibold leading-[1.02] tracking-[-0.045em] text-white sm:text-6xl lg:text-[4.65rem]">
            Turning data into decisions that move business forward.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            I build clear dashboards, analyse complex data and translate business requirements into practical solutions using Power BI, SQL, Python and R.
          </p>

          <div className="mt-8">
            <CTAButtons />
          </div>

          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-sm text-slate-400">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-sky-300" aria-hidden="true" />
              Tirunelveli, India
            </span>
            <span className="inline-flex items-center gap-2">
              <Database className="h-4 w-4 text-sky-300" aria-hidden="true" />
              Power BI · SQL · Python
            </span>
          </div>
        </motion.div>

        <motion.article
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="surface-card relative overflow-hidden p-3 sm:p-4"
        >
          <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/70 to-transparent" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-slate-950">
            <img
              src={featuredDashboard.image}
              alt={`${featuredDashboard.title} preview`}
              className="aspect-[16/10] w-full object-contain"
            />
            <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/85 px-3 py-1.5 text-xs font-semibold text-slate-100 backdrop-blur-md">
              <BarChart3 className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
              Featured dashboard
            </div>
          </div>

          <div className="px-2 pb-2 pt-5 sm:px-3">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-300">Power BI · People analytics</p>
                <h2 className="mt-2 font-heading text-xl font-semibold text-white">{featuredDashboard.title}</h2>
              </div>
              <button
                type="button"
                onClick={() => scrollToSection('work')}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-200 transition hover:border-sky-300/40 hover:text-sky-200"
                aria-label="View dashboard projects"
              >
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-400">{featuredDashboard.objective}</p>
          </div>
        </motion.article>
      </div>

      <motion.dl
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.22 }}
        className="container-shell relative mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-3"
      >
        {proofPoints.map((item) => (
          <div key={item.label} className="bg-[#07111f]/95 px-5 py-5 sm:px-6">
            <dt className="text-sm text-slate-400">{item.label}</dt>
            <dd className="mt-1 font-heading text-2xl font-semibold text-white">{item.value}</dd>
          </div>
        ))}
      </motion.dl>
    </section>
  )
}
