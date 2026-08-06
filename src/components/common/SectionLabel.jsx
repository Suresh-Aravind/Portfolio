import { motion } from 'framer-motion'

export default function SectionLabel({ children, align = 'left' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`flex items-center gap-3 ${align === 'center' ? 'justify-center' : 'justify-start'}`}
    >
      <span className="h-px w-8 bg-gradient-to-r from-accent-blue to-accent-emerald" aria-hidden="true" />
      <span className="section-kicker font-heading text-xs font-semibold uppercase tracking-[0.28em]">
        {children}
      </span>
    </motion.div>
  )
}
