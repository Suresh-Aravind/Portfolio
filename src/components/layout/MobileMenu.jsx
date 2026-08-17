import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, X } from 'lucide-react'
import { navItems } from '../../data/navigation'
import { personal } from '../../data/personal'
import { cn } from '../../utils/cn'

const focusableSelector = 'a[href], button:not([disabled])'

export default function MobileMenu({ open, activeId, onClose }) {
  const panelRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined

    const previouslyFocused = document.activeElement
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    panelRef.current?.querySelector(focusableSelector)?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }
      if (event.key !== 'Tab') return

      const focusable = [...(panelRef.current?.querySelectorAll(focusableSelector) ?? [])]
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = originalOverflow
      previouslyFocused?.focus?.()
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 cursor-default bg-slate-950/75 backdrop-blur-sm lg:hidden"
            onClick={onClose}
            aria-label="Close navigation menu"
          />
          <motion.div
            ref={panelRef}
            id="mobile-navigation"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-4 top-20 z-50 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-2xl border border-white/10 bg-[#0a1627] p-3 shadow-2xl lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="mb-2 flex items-center justify-between px-2 py-1">
              <p className="font-heading text-sm font-semibold text-white">Navigation</p>
              <button type="button" onClick={onClose} className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-slate-300 hover:text-white" aria-label="Close menu">
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <nav aria-label="Mobile navigation links">
              <ul className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`/#${item.id}`}
                      onClick={onClose}
                      aria-current={activeId === item.id ? 'location' : undefined}
                      className={cn(
                        'flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-base font-medium transition',
                        activeId === item.id ? 'bg-sky-300/10 text-sky-200' : 'text-slate-300 hover:bg-white/[0.04] hover:text-white'
                      )}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <a href={personal.resumeUrl} target="_blank" rel="noreferrer" className="button-primary mt-3 w-full" onClick={onClose}>
              <Download className="h-4 w-4" aria-hidden="true" />
              Download résumé
            </a>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
