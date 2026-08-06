export default function ThreeFallback({ className = '' }) {
  return (
    <div
      className={`flex items-center justify-center rounded-full bg-gradient-to-br from-accent-blue/15 via-transparent to-accent-emerald/15 ${className}`}
      aria-hidden="true"
    >
      <div className="h-1/2 w-1/2 rounded-full border border-accent-blue/30" />
    </div>
  )
}
