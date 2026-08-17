import { ArrowUpRight } from 'lucide-react'
import { navItems } from '../../data/navigation'
import { personal } from '../../data/personal'
import SocialLinks from '../common/SocialLinks'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/10 bg-[#050c16]">
      <div className="container-shell py-12 sm:py-14">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <a href="/#home" className="font-heading text-xl font-semibold text-white">{personal.shortName}</a>
            <p className="mt-2 max-w-lg text-sm leading-6 text-slate-400">
              Data Analyst / BI Developer building clear dashboards, thoughtful analysis and practical digital systems.
            </p>
          </div>
          <a href={`mailto:${personal.email}`} className="group inline-flex items-center gap-2 text-sm font-semibold text-slate-200 transition hover:text-sky-200">
            {personal.email}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-9 flex flex-col gap-7 border-t border-white/10 pt-7 lg:flex-row lg:items-center lg:justify-between">
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-5 gap-y-3">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a href={`/#${item.id}`} className="text-sm text-slate-500 transition hover:text-white">{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <SocialLinks />
        </div>

        <p className="mt-8 text-xs text-slate-600">© {year} {personal.shortName}. Designed and developed with care.</p>
      </div>
    </footer>
  )
}
