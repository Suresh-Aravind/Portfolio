import { ExternalLink } from 'lucide-react'
import GlassPanel from '../common/GlassPanel'

export default function CertificateCard({ certificate, className = '' }) {
  return (
    <GlassPanel className={`group flex h-full min-h-[24rem] flex-col overflow-hidden border border-white/8 bg-white/[0.03] shadow-[0_18px_50px_-28px_rgba(14,165,233,0.45)] transition-transform duration-300 hover:-translate-y-1 ${className}`}>
      <a
        href={certificate.credentialUrl}
        target="_blank"
        rel="noreferrer"
        className="relative block overflow-hidden border-b border-ink-muted/10 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950"
        aria-label={`View ${certificate.name} certificate`}
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          {certificate.image ? (
            <img
              src={certificate.image}
              alt={`${certificate.name} certificate from ${certificate.organisation}`}
              className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
              loading="lazy"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_30%_30%,rgba(56,189,248,0.15),transparent_28%),radial-gradient(circle_at_70%_70%,rgba(52,211,153,0.12),transparent_26%),linear-gradient(135deg,rgba(15,23,42,0.96),rgba(3,7,18,0.96))] px-6 text-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent-blue/80">Certificate</p>
                <p className="mt-3 font-heading text-2xl font-semibold text-ink">{certificate.name}</p>
                <p className="mt-2 text-sm text-ink-muted">{certificate.organisation}</p>
              </div>
            </div>
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent" />
        </div>
      </a>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="min-h-[3rem] font-heading text-base font-semibold leading-snug text-ink">{certificate.name}</h3>
        <p className="mt-1 text-sm text-ink-muted">{certificate.organisation}</p>
        <p className="mt-1 text-xs font-medium uppercase tracking-wide text-accent-emerald">{certificate.date}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="rounded-full border border-ink-muted/15 bg-white/[0.03] px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-ink-muted">
            Verified
          </span>
          <span className="rounded-full border border-accent-blue/20 bg-accent-blue/10 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-accent-blue">
            Equal size
          </span>
        </div>
        <a
          href={certificate.credentialUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-medium text-accent-blue transition-colors duration-200 hover:text-accent-emerald"
        >
          View Certificate
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </GlassPanel>
  )
}
