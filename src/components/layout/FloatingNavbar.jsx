import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Menu } from 'lucide-react'
import { navItems } from '../../data/navigation'
import { personal } from '../../data/personal'
import { useActiveSection } from '../../hooks/useActiveSection'
import { scrollToSection } from '../../utils/scrollTo'
import { cn } from '../../utils/cn'
import MobileMenu from './MobileMenu'

const sectionIds = ['home', ...navItems.map((item) => item.id)]

export default function FloatingNavbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const activeId = useActiveSection(sectionIds)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navigate = (id) => {
    setMenuOpen(false)
    scrollToSection(id)
  }

  return (
    <>
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6"
      >
        <nav
          aria-label="Primary navigation"
          className={cn(
            'mx-auto flex w-full max-w-6xl items-center justify-between rounded-2xl border px-3 transition-all duration-300 sm:px-4',
            scrolled
              ? 'border-white/10 bg-slate-950/75 py-2 shadow-[0_18px_60px_rgba(2,6,23,0.45)] backdrop-blur-2xl'
              : 'border-transparent bg-transparent py-3'
          )}
        >
          <button
            type="button"
            onClick={() => navigate('home')}
            className="group flex min-w-0 items-center gap-3 rounded-xl text-left focus-visible:outline-none"
            aria-label="SURESH ARAVIND R, return to home"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 via-accent-blue to-accent-emerald font-heading text-xs font-bold text-white shadow-[0_8px_28px_rgba(56,189,248,0.24)] transition-transform group-hover:scale-105">
              SAR
            </span>
            <span className="hidden min-w-0 sm:block">
              <span className="block truncate font-heading text-sm font-semibold text-ink">{personal.shortName}</span>
              <span className="block text-[0.62rem] font-medium uppercase tracking-[0.16em] text-ink-muted">
                Aspiring Data Analyst
              </span>
            </span>
          </button>

          <ul className="hidden items-center gap-0.5 lg:flex">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => navigate(item.id)}
                  aria-current={activeId === item.id ? 'page' : undefined}
                  className={cn(
                    'relative rounded-xl px-3.5 py-2 font-heading text-sm font-medium transition-colors duration-200',
                    activeId === item.id ? 'text-ink' : 'text-ink-muted hover:text-ink'
                  )}
                >
                  {item.label}
                  {activeId === item.id && (
                    <motion.span
                      layoutId="nav-active-line"
                      className="absolute inset-x-3 bottom-0 h-px bg-gradient-to-r from-violet-400 via-accent-blue to-accent-emerald"
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-ink lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </nav>
      </motion.header>

      <MobileMenu open={menuOpen} activeId={activeId} onNavigate={navigate} onClose={() => setMenuOpen(false)} />
    </>
  )
}
