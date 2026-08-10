import { motion } from 'framer-motion'

export default function AvailabilityBadge() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="inline-flex w-fit items-center gap-2.5 rounded-full border border-accent-emerald/25 bg-accent-emerald/[0.08] px-4 py-2 text-xs font-semibold text-ink shadow-[0_0_24px_rgba(52,211,153,0.08)] backdrop-blur-md sm:text-sm"
    >
      <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-emerald opacity-50" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent-emerald" />
      </span>
      Available for Data Analyst &amp; BI opportunities
    </motion.div>
  )
}
