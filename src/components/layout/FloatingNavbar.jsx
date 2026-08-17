import { useCallback, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Download, Menu } from 'lucide-react'
import { navItems } from '../../data/navigation'
import { personal } from '../../data/personal'
import { useActiveSection } from '../../hooks/useActiveSection'
import { cn } from '../../utils/cn'
import MobileMenu from './MobileMenu'

const sectionIds = ['home', ...navItems.map((item) => item.id)]

export default function FloatingNavbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const activeId = useActiveSection(sectionIds)
  const closeMenu = useCallback(() => setMenuOpen(false), [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6"
      >
        <nav
          aria-label="Primary navigation"
          className={cn(
            'mx-auto flex w-full max-w-[1240px] items-center justify-between rounded-2xl border px-3 py-2.5 transition duration-300 sm:px-4',
            scrolled
              ? 'border-white/10 bg-[#07111f]/90 shadow-[0_16px_50px_rgba(2,6,23,0.34)] backdrop-blur-xl'
              : 'border-white/[0.06] bg-[#07111f]/55 backdrop-blur-md'
          )}
        >
          <a href="/#home" className="group flex min-w-0 items-center gap-3 rounded-xl" aria-label="Suresh Aravind R, home">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-300/20 bg-sky-300/10 font-heading text-xs font-bold text-sky-200 transition group-hover:bg-sky-300/15">
              SAR
            </span>
            <span className="hidden min-w-0 sm:block">
              <span className="block truncate font-heading text-sm font-semibold text-white">{personal.shortName}</span>
              <span className="block text-xs text-slate-500">Data Analyst / BI Developer</span>
            </span>
          </a>

          <ul className="hidden items-center gap-0.5 lg:flex">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`/#${item.id}`}
                  aria-current={activeId === item.id ? 'location' : undefined}
                  className={cn(
                    'relative block rounded-lg px-3 py-2 text-sm font-medium transition',
                    activeId === item.id ? 'text-white' : 'text-slate-400 hover:text-white'
                  )}
                >
                  {item.label}
                  {activeId === item.id && (
                    <motion.span layoutId="nav-active-line" className="absolute inset-x-3 bottom-0 h-px bg-sky-300" />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a href={personal.resumeUrl} target="_blank" rel="noreferrer" className="hidden items-center gap-2 rounded-xl bg-sky-300 px-3.5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-sky-200 lg:inline-flex">
              <Download className="h-4 w-4" aria-hidden="true" />
              Résumé
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </nav>
      </motion.header>

      <MobileMenu open={menuOpen} activeId={activeId} onClose={closeMenu} />
    </>
  )
}
