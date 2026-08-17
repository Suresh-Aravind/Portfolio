import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

export default function ProcessStep({ step, isActive, onEnter }) {
  return (
    <motion.div
      onViewportEnter={onEnter}
      viewport={{ margin: '-45% 0px -45% 0px' }}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="flex gap-5 py-8 first:pt-0 last:pb-0"
    >
      <div className="flex flex-col items-center">
        <span
          className={cn(
            'flex h-11 w-11 shrink-0 items-center justify-center rounded-full border font-heading text-sm font-semibold transition-colors duration-300',
            isActive
              ? 'border-transparent bg-gradient-to-br from-accent-blue to-accent-emerald text-slate-950'
              : 'border-ink-muted/25 text-ink-muted'
          )}
        >
          {step.step}
        </span>
      </div>
      <div className="pt-1.5">
        <h3
          className={cn(
            'font-heading text-xl font-semibold transition-colors duration-300',
            isActive ? 'text-ink' : 'text-ink-muted'
          )}
        >
          {step.title}
        </h3>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-muted">{step.description}</p>
      </div>
    </motion.div>
  )
}
