import { Heart } from 'lucide-react'
import { motion } from 'framer-motion'
import { navItems } from '../../data/navigation'
import { personal } from '../../data/personal'
import { scrollToSection } from '../../utils/scrollTo'
import SocialLinks from '../common/SocialLinks'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const footerNav = navItems.filter((item) => item.id !== 'home')

export default function Footer() {
  const year = new Date().getFullYear()
  const reducedMotion = useReducedMotion()

  return (
    <motion.footer
      initial={reducedMotion ? false : { opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reducedMotion ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="border-t border-white/8 bg-slate-950/70"
    >
      <div className="container-shell flex flex-col gap-10 py-14 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="font-heading text-xl font-semibold text-ink">{personal.shortName}</p>
            <p className="mt-1 text-sm text-ink-muted">Aspiring Data Analyst | Data Scientist</p>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-ink-muted">
              Building recruiter-friendly analytics projects, dashboards and data systems with a clear, polished presentation.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <p className="font-heading text-sm font-semibold uppercase tracking-[0.2em] text-ink-muted">Navigate</p>
            <ul className="mt-4 flex flex-col gap-3">
              {footerNav.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className="text-sm text-ink-muted transition-colors duration-200 hover:text-accent-blue"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-heading text-sm font-semibold uppercase tracking-[0.2em] text-ink-muted">Connect</p>
            <SocialLinks className="mt-4" />
            <p className="mt-5 text-sm text-ink-muted">Designed and developed by SURESH ARAVIND R.</p>
          </div>
        </div>

        <div className="flex flex-col-reverse items-center gap-4 border-t border-white/8 pt-8 text-xs text-ink-muted sm:flex-row sm:justify-between">
          <p>&copy; {year} {personal.shortName}. All rights reserved.</p>
          <p className="inline-flex items-center gap-2 text-center sm:text-right"><Heart className="h-3.5 w-3.5 text-rose-400" />Built for opportunity</p>
        </div>
      </div>
    </motion.footer>
  )
}
