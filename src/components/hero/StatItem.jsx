export default function StatItem({ label, value }) {
  return (
    <div className="min-w-0">
      <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-ink-muted/70">{label}</dt>
      <dd className="mt-1 truncate font-heading text-sm font-semibold text-ink">{value}</dd>
    </div>
  )
}
