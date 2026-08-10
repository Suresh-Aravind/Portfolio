import { AnimatePresence, motion } from 'framer-motion'
import { Download, X } from 'lucide-react'
import { navItems } from '../../data/navigation'
import { personal } from '../../data/personal'
import { cn } from '../../utils/cn'

export default function MobileMenu({ open, activeId, onNavigate, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-base/70 backdrop-blur-sm lg:hidden"
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-4 top-20 z-50 rounded-3xl border border-ink-muted/15 bg-base-panel/95 p-3 shadow-glass backdrop-blur-xl lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="mb-2 flex justify-end">
              <button type="button" onClick={onClose} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-ink-muted" aria-label="Close menu">
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <ul className="flex flex-col gap-1">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    aria-current={activeId === item.id ? 'true' : undefined}
                    className={cn(
                      'flex w-full items-center justify-between rounded-2xl px-5 py-4 text-left font-heading text-lg font-medium transition-colors duration-200',
                      activeId === item.id ? 'bg-ink/10 text-ink' : 'text-ink-muted hover:bg-ink/5 hover:text-ink'
                    )}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
            <a
              href={personal.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-accent-blue to-accent-emerald px-5 py-4 font-heading text-base font-semibold text-base"
            >
              <Download className="h-5 w-5" aria-hidden="true" />
              Resume
            </a>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
