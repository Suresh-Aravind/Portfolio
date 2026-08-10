import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Gauge, TrendingUp } from 'lucide-react'
import SectionHeading from '../components/common/SectionHeading'
import GlassPanel from '../components/common/GlassPanel'
import { dashboards } from '../data/dashboards'

function DashboardPreview({ dashboard, open, onToggle }) {
  return (
    <GlassPanel className="overflow-hidden border border-white/8">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6"
        aria-expanded={open}
      >
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ink-muted">Power BI</p>
          <h3 className="mt-2 font-heading text-2xl font-semibold text-ink sm:text-[1.7rem]">{dashboard.title}</h3>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-muted sm:text-base">{dashboard.objective}</p>
        </div>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-ink-muted">
          <ChevronDown className={`h-5 w-5 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="grid min-w-0 gap-0 border-t border-white/8 lg:grid-cols-[minmax(340px,0.72fr)_minmax(0,1.28fr)]">
              <div className="relative min-w-0 self-start overflow-hidden border-b border-white/8 bg-slate-950/80 lg:sticky lg:top-24 lg:border-b-0 lg:border-r lg:border-white/8">
                <img src={dashboard.image} alt={`${dashboard.title} report preview`} loading="lazy" className="aspect-video w-full object-contain" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
                <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/80 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-cyan-100">
                  <Gauge className="h-3.5 w-3.5" aria-hidden="true" />
                  Visual preview
                </div>
              </div>

              <div className="flex min-w-0 flex-col gap-5 p-6 sm:p-8">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="min-w-0 rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted">Requirements</p>
                    <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink-muted">
                      {dashboard.requirements.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-blue" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="min-w-0 rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted">Structure</p>
                    <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink-muted">
                      {dashboard.structure.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-emerald" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="min-w-0 rounded-2xl border border-white/8 bg-white/[0.03] p-4 sm:col-span-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted">Workflow</p>
                    <ol className="mt-3 space-y-2 text-sm leading-relaxed text-ink-muted">
                      {dashboard.workflow.map((item, index) => (
                        <li key={item} className="flex gap-2">
                          <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-950/70 text-[0.65rem] font-semibold text-accent-blue">
                            {index + 1}
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                <div className="grid min-w-0 gap-5">
                  <div className="min-w-0 rounded-3xl border border-white/8 bg-[radial-gradient(circle_at_20%_20%,rgba(56,189,248,0.12),transparent_28%),radial-gradient(circle_at_80%_0%,rgba(52,211,153,0.1),transparent_24%),linear-gradient(180deg,rgba(15,23,42,0.96),rgba(3,7,18,0.96))] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
                    <div className="flex flex-col items-start gap-3 border-b border-white/8 pb-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="min-w-0">
                        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-ink-muted">Dashboard canvas</p>
                        <h4 className="mt-2 font-heading text-xl font-semibold text-ink">{dashboard.title}</h4>
                      </div>
                      <span className="max-w-full shrink-0 whitespace-nowrap rounded-full border border-accent-blue/20 bg-accent-blue/10 px-3 py-1 text-center text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-accent-blue">
                        Visual format
                      </span>
                    </div>

                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                      {dashboard.visualMetrics.map((metric) => (
                        <div key={metric.label} className="min-w-0 rounded-2xl border border-white/8 bg-white/[0.04] p-4">
                          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-ink-muted">{metric.label}</p>
                          <p className="mt-3 font-heading text-2xl font-semibold text-ink">{metric.value}</p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-5 grid min-w-0 gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(220px,0.88fr)]">
                      <div className="min-w-0 rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted">Trend view</p>
                          <TrendingUp className="h-4 w-4 text-accent-emerald" aria-hidden="true" />
                        </div>
                        <div className="mt-5 flex h-40 items-end gap-2 rounded-2xl border border-white/8 bg-slate-950/60 px-4 py-4">
                          {dashboard.visualBreakdown.map((bar, index) => (
                            <div key={`${dashboard.id}-bar-${index}`} className="flex flex-1 items-end justify-center">
                              <div
                                className="w-full max-w-8 rounded-t-lg bg-gradient-to-t from-accent-blue via-accent-emerald to-accent-amber"
                                style={{ height: `${bar}%`, opacity: 0.62 + index * 0.05 }}
                              />
                            </div>
                          ))}
                        </div>
                        <div className="mt-3 flex items-center justify-between text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-ink-muted">
                          <span>Low</span>
                          <span>High</span>
                        </div>
                      </div>

                      <div className="min-w-0 rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted">KPI focus</p>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {dashboard.kpis.map((kpi) => (
                            <span key={kpi} className="rounded-full border border-white/10 bg-slate-950/60 px-3 py-1 text-xs text-ink-muted">
                              {kpi}
                            </span>
                          ))}
                        </div>

                        <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted">Tools used</p>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {dashboard.tools.map((tool) => (
                            <span key={tool} className="rounded-full border border-white/10 bg-slate-950/60 px-3 py-1 text-xs text-ink-muted">
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 rounded-2xl border border-white/8 bg-accent-emerald/10 p-4 text-sm leading-relaxed text-ink">
                      {dashboard.objective}
                    </div>
                  </div>

                  <div className="min-w-0 overflow-hidden rounded-3xl border border-white/8 bg-slate-950/80 p-5">
                    <div className="flex flex-col items-start gap-3 border-b border-white/8 pb-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="min-w-0">
                        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-ink-muted">Selected project</p>
                        <p className="mt-2 font-heading text-lg font-semibold text-ink">{dashboard.title}</p>
                      </div>
                      <span className="shrink-0 whitespace-nowrap rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-ink-muted">
                        Power BI
                      </span>
                    </div>

                    <div className="mt-4 grid auto-rows-fr gap-3 sm:grid-cols-2">
                      {dashboard.requirements.map((item) => (
                        <div key={item} className="h-full min-w-0 rounded-2xl border border-white/8 bg-white/[0.03] p-4 sm:last:col-span-2">
                          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-ink-muted">Requirement</p>
                          <p className="mt-2 text-sm leading-relaxed text-ink">{item}</p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                      <p className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-ink-muted">Workflow summary</p>
                      <ol className="mt-3 space-y-3 text-sm leading-relaxed text-ink-muted">
                        {dashboard.workflow.map((step, index) => (
                          <li key={step} className="flex gap-3">
                            <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-blue/15 text-xs font-semibold text-accent-blue">
                              {index + 1}
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div className="mt-4 rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                      <p className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-ink-muted">Structure summary</p>
                      <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink-muted">
                        {dashboard.structure.map((item) => (
                          <li key={item} className="flex gap-2">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-emerald" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </GlassPanel>
  )
}

export default function Dashboards() {
  const [activeId, setActiveId] = useState(dashboards[0]?.id ?? null)
  const selectedDashboard = useMemo(() => dashboards.find((dashboard) => dashboard.id === activeId) ?? dashboards[0], [activeId])

  return (
    <section id="dashboards" className="relative py-24 sm:py-28" aria-label="Power BI dashboards">
      <div className="container-shell">
        <SectionHeading
          label="Dashboards"
          title="Power BI projects"
          subtitle="Click a project name to open it in a visual dashboard format with the structure, workflow and requirements shown below."
          className="mb-12"
        />

        <div className="mb-6 flex flex-wrap gap-2">
          {dashboards.map((dashboard) => (
            <button
              key={dashboard.id}
              type="button"
              onClick={() => setActiveId(dashboard.id)}
              aria-pressed={activeId === dashboard.id}
              className={`rounded-full border px-5 py-2 font-heading text-sm font-medium transition-colors duration-200 ${
                activeId === dashboard.id
                  ? 'border-transparent bg-gradient-to-r from-accent-blue to-accent-emerald text-base'
                  : 'border-ink-muted/20 text-ink-muted hover:border-accent-blue/40 hover:text-ink'
              }`}
            >
              {dashboard.title}
            </button>
          ))}
        </div>

        {selectedDashboard && <DashboardPreview dashboard={selectedDashboard} open onToggle={() => setActiveId(null)} />}
      </div>
    </section>
  )
}
