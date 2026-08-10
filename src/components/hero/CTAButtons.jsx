import { ArrowRight, Download, Github, MessageCircle } from 'lucide-react'
import MagneticButton from '../common/MagneticButton'
import { scrollToSection } from '../../utils/scrollTo'
import { personal } from '../../data/personal'

export default function CTAButtons() {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <MagneticButton
        type="button"
        onClick={() => scrollToSection('work')}
        className="group w-full shadow-[0_14px_40px_-14px_rgba(56,189,248,0.75)] sm:w-auto"
      >
        Explore my work
        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
      </MagneticButton>
      <MagneticButton
        type="button"
        variant="secondary"
        onClick={() => scrollToSection('contact')}
        className="group w-full sm:w-auto"
      >
        <MessageCircle className="h-4 w-4 text-accent-blue" aria-hidden="true" />
        Start a conversation
      </MagneticButton>
      <MagneticButton
        as="a"
        href={personal.resumeUrl}
        target="_blank"
        rel="noreferrer"
        className="group w-full sm:w-auto"
        aria-label="Open SURESH ARAVIND R resume"
      >
        <Download className="h-4 w-4 text-accent-emerald transition-transform duration-200 group-hover:-translate-y-0.5" aria-hidden="true" />
        Resume
      </MagneticButton>
      <MagneticButton
        as="a"
        href={personal.social.github}
        target="_blank"
        rel="noreferrer"
        variant="secondary"
        className="group w-full sm:w-auto"
        aria-label="Visit SURESH ARAVIND R on GitHub"
      >
        <Github className="h-4 w-4 text-violet-300 transition-transform duration-300 group-hover:rotate-12" aria-hidden="true" />
        GitHub
      </MagneticButton>
    </div>
  )
}
