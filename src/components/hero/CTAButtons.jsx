import { ArrowRight, Download, Github } from 'lucide-react'
import { scrollToSection } from '../../utils/scrollTo'
import { personal } from '../../data/personal'

export default function CTAButtons() {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
      <button
        type="button"
        onClick={() => scrollToSection('work')}
        className="button-primary group"
      >
        View selected work
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
      </button>
      <a
        href={personal.resumeUrl}
        target="_blank"
        rel="noreferrer"
        className="button-secondary group"
        aria-label="Open Suresh Aravind R's résumé"
      >
        <Download className="h-4 w-4 text-sky-300 transition-transform group-hover:-translate-y-0.5" aria-hidden="true" />
        Download résumé
      </a>
      <a
        href={personal.social.github}
        target="_blank"
        rel="noreferrer"
        className="button-quiet"
        aria-label="View Suresh Aravind R on GitHub"
      >
        <Github className="h-4 w-4" aria-hidden="true" />
        GitHub
      </a>
    </div>
  )
}
