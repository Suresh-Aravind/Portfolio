import { Github, Linkedin, Mail } from 'lucide-react'
import { personal } from '../../data/personal'

const links = [
  { key: 'linkedin', label: 'LinkedIn', icon: Linkedin, href: personal.social.linkedin },
  { key: 'github', label: 'GitHub', icon: Github, href: personal.social.github },
  {
    key: 'email',
    label: `Open Gmail to email ${personal.email}`,
    icon: Mail,
    href: personal.emailComposeUrl,
  },
]

export default function SocialLinks({ className = '' }) {
  return (
    <ul className={`flex items-center gap-3 ${className}`}>
      {links.map(({ key, label, icon: Icon, href }) => (
        <li key={key}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            title={key === 'email' ? personal.email : label}
            className={`group relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border transition-all duration-300 hover:-translate-y-1 ${
              key === 'email'
                ? 'border-red-400/55 bg-gradient-to-br from-red-500/30 via-orange-400/25 to-yellow-300/30 text-yellow-100 shadow-[0_10px_28px_-14px_rgba(248,113,113,0.85)] hover:border-yellow-300/80 hover:text-white hover:shadow-[0_12px_30px_-12px_rgba(250,204,21,0.8)]'
                : 'border-ink-muted/20 bg-white/[0.025] text-ink-muted hover:border-accent-blue/60 hover:text-accent-blue hover:shadow-[0_10px_28px_-12px_rgba(56,189,248,0.9)]'
            }`}
          >
            <span
              className={`absolute inset-0 translate-y-full transition-transform duration-300 group-hover:translate-y-0 ${
                key === 'email' ? 'bg-red-400/15' : 'bg-accent-blue/10'
              }`}
            />
            <Icon
              className={`relative transition-transform duration-300 group-hover:scale-110 ${
                key === 'email' ? 'h-5 w-5' : 'h-4 w-4'
              }`}
              aria-hidden="true"
            />
          </a>
        </li>
      ))}
    </ul>
  )
}
