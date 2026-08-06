import { Github, Linkedin, Mail } from 'lucide-react'
import { personal } from '../../data/personal'

const links = [
  { key: 'linkedin', label: 'LinkedIn', icon: Linkedin, href: personal.social.linkedin },
  { key: 'github', label: 'GitHub', icon: Github, href: personal.social.github },
  { key: 'email', label: 'Email', icon: Mail, href: personal.social.email },
]

export default function SocialLinks({ className = '' }) {
  return (
    <ul className={`flex items-center gap-3 ${className}`}>
      {links.map(({ key, label, icon: Icon, href }) => (
        <li key={key}>
          <a
            href={href}
            target={key === 'email' ? undefined : '_blank'}
            rel={key === 'email' ? undefined : 'noreferrer'}
            aria-label={label}
            className="group relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-ink-muted/20 bg-white/[0.025] text-ink-muted transition-all duration-300 hover:-translate-y-1 hover:border-accent-blue/60 hover:text-accent-blue hover:shadow-[0_10px_28px_-12px_rgba(56,189,248,0.9)]"
          >
            <span className="absolute inset-0 translate-y-full bg-accent-blue/10 transition-transform duration-300 group-hover:translate-y-0" />
            <Icon className="relative h-4 w-4 transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  )
}
