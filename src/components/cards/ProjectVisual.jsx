import { BarChart3, GitBranch, LayoutGrid } from 'lucide-react'

const CATEGORY_ICONS = {
  Analytics: BarChart3,
  'Business Systems': GitBranch,
  'Web Development': LayoutGrid,
}

const BAR_PATTERNS = [40, 65, 30, 80, 55, 90, 45]

export default function ProjectVisual({ category, number, className = '' }) {
  const Icon = CATEGORY_ICONS[category] ?? BarChart3

  return (
    <div
      className={`project-visual relative flex items-center justify-center overflow-hidden rounded-2xl border border-accent-blue/15 bg-gradient-to-br from-canvas-panel/95 via-canvas-soft/90 to-canvas-panel/95 p-8 shadow-[inset_0_1px_0_rgba(248,250,252,0.08)] ${className}`}
      aria-hidden="true"
    >
      <span className="absolute -right-4 -top-6 z-10 font-heading text-8xl font-bold text-ink-muted/[0.06]">
        {number}
      </span>
      <div className="relative z-10 flex w-full max-w-[220px] flex-col items-center gap-6">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-accent-blue/20 bg-gradient-to-br from-accent-blue/25 to-accent-emerald/20 shadow-[0_12px_40px_rgba(56,189,248,0.18)] backdrop-blur-md">
          <Icon className="h-7 w-7 text-accent-blue" />
        </div>
        <div className="flex h-16 w-full items-end gap-2">
          {BAR_PATTERNS.map((height, index) => (
            <span
              key={index}
              className="flex-1 rounded-t-sm bg-gradient-to-t from-accent-blue/70 to-accent-emerald/70"
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
