import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

export default function SectionHeading({ label, title, subtitle, align = 'left', className }) {
  const alignment = align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left'

  return (
    <div className={cn('flex max-w-3xl flex-col gap-4', alignment, className)}>
      {label && (
        <div className="flex items-center gap-3">
          <span className="h-px w-7 bg-sky-300" aria-hidden="true" />
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-300">
            {label}
          </span>
        </div>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="text-balance font-heading text-3xl font-semibold leading-tight tracking-[-0.025em] text-white sm:text-4xl lg:text-[2.8rem]"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <p className={cn('max-w-2xl text-base leading-7 text-slate-400 sm:text-lg', align === 'center' && 'mx-auto')}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
