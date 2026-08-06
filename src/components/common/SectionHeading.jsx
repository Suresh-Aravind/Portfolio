import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

export default function SectionHeading({ label, title, subtitle, align = 'left', className }) {
  const alignment = align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left'
  const titleWords = typeof title === 'string' ? title.split(' ') : [title]

  return (
    <div className={cn('flex flex-col gap-4', alignment, className)}>
      {label && (
        <div className="flex items-center gap-3">
          <span className="h-px w-8 bg-gradient-to-r from-accent-blue to-accent-emerald" aria-hidden="true" />
          <span className="section-kicker font-heading text-xs font-semibold uppercase tracking-[0.28em]">
            {label}
          </span>
        </div>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="section-title text-balance font-heading text-3xl font-semibold leading-tight text-ink sm:text-4xl lg:text-[2.75rem]"
      >
        {titleWords.map((word, index) => (
          <motion.span
            key={`${word}-${index}`}
            initial={{ opacity: 0, y: 18, filter: 'blur(5px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.55, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
            className={cn('section-title__word', index === titleWords.length - 1 && 'section-title__word--accent')}
          >
            {word}
            {index < titleWords.length - 1 && '\u00A0'}
          </motion.span>
        ))}
      </motion.h2>
      {subtitle && (
        <p className={cn('max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg', align === 'center' && 'mx-auto')}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
