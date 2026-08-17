import { motion } from 'framer-motion'
import { ArrowUpRight, BarChart3, ExternalLink, Image } from 'lucide-react'
import SectionHeading from '../components/common/SectionHeading'
import { dashboards } from '../data/dashboards'

function DashboardCard({ dashboard, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="surface-card group flex h-full flex-col overflow-hidden"
    >
      <a
        href={dashboard.image}
        target="_blank"
        rel="noreferrer"
        className="relative block overflow-hidden border-b border-white/10 bg-slate-950"
        aria-label={`Open a full-size preview of ${dashboard.title}`}
      >
        <img
          src={dashboard.image}
          alt={`${dashboard.title} screenshot`}
          loading="lazy"
          className="aspect-[16/10] w-full object-contain transition duration-500 group-hover:scale-[1.015]"
        />
        <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/80 px-3 py-1.5 text-xs font-semibold text-slate-100 opacity-0 backdrop-blur-md transition group-hover:opacity-100 group-focus-within:opacity-100">
          <Image className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
          Full preview
        </span>
      </a>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-sky-300">
            <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
            Power BI
          </span>
          <span className="text-xs text-slate-500">0{index + 1}</span>
        </div>

        <h3 className="mt-4 font-heading text-xl font-semibold leading-snug text-white">{dashboard.title}</h3>
        <p className="mt-3 text-sm leading-6 text-slate-400">{dashboard.objective}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {dashboard.tools.slice(0, 4).map((tool) => (
            <span key={tool} className="skill-chip">{tool}</span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
          <a
            href={dashboard.image}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-sky-200"
          >
            View dashboard
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          {dashboard.liveUrl && (
            <a
              href={dashboard.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="ml-auto inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition hover:text-sky-200"
              aria-label={`Open ${dashboard.title} in Power BI; Microsoft sign-in may be required`}
              title="Microsoft sign-in may be required"
            >
              Power BI report
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}

export default function Dashboards() {
  return (
    <section id="work" className="relative py-24 sm:py-28" aria-label="Selected dashboard work">
      <div className="container-shell">
        <SectionHeading
          label="Selected work"
          title="Dashboards designed for real decisions"
          subtitle="A selection of Power BI reports that turn complex datasets into focused, easy-to-read business views."
          className="mb-12"
        />

        <div className="grid items-stretch gap-6 lg:grid-cols-3">
          {dashboards.map((dashboard, index) => (
            <DashboardCard key={dashboard.id} dashboard={dashboard} index={index} />
          ))}
        </div>

        <p className="mt-5 text-xs leading-5 text-slate-500">
          Interactive Power BI links may require a Microsoft account or report permission. Full-size portfolio previews are always available.
        </p>
      </div>
    </section>
  )
}
