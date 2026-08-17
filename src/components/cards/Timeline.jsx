import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Briefcase } from 'lucide-react'
import GlassPanel from '../common/GlassPanel'

export default function Timeline({ items }) {
  const [openId, setOpenId] = useState(items[0]?.id ?? null)

  return (
    <div className="relative flex flex-col gap-6 lg:flex-row lg:gap-8">
      <div
        className="absolute left-5 top-2 bottom-2 w-px bg-gradient-to-b from-accent-blue via-accent-emerald to-accent-amber lg:left-0 lg:right-0 lg:top-5 lg:h-px lg:w-auto lg:bg-gradient-to-r"
        aria-hidden="true"
      />

      {items.map((item) => {
        const isOpen = openId === item.id
        return (
          <div key={item.id} className="relative flex-1 pl-14 lg:pl-0 lg:pt-14">
            <span
              className="absolute left-3 top-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-accent-blue bg-canvas lg:left-1/2 lg:top-3 lg:-translate-x-1/2"
              aria-hidden="true"
            >
              <Briefcase className="h-2.5 w-2.5 text-accent-blue" />
            </span>

            <GlassPanel className="overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : item.id)}
                aria-expanded={isOpen}
                className="flex w-full items-start justify-between gap-4 p-5 text-left"
              >
                <div>
                  <p className="font-heading text-base font-semibold text-ink">{item.role}</p>
                  <p className="mt-0.5 text-sm text-ink-muted">{item.organisation}</p>
                </div>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-ink-muted transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="px-5 pb-5">
                      <ul className="flex flex-col gap-2">
                        {item.responsibilities.map((point, index) => (
                          <li key={index} className="flex gap-2 text-sm leading-relaxed text-ink-muted">
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-emerald" aria-hidden="true" />
                            {point}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-ink-muted/15 px-3 py-1 text-xs font-medium text-ink-muted"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </GlassPanel>
          </div>
        )
      })}
    </div>
  )
}
