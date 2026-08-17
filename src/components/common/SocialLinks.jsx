import { Github, Linkedin, Mail } from 'lucide-react'
import { personal } from '../../data/personal'

const links = [
  { key: 'linkedin', label: 'LinkedIn', icon: Linkedin, href: personal.social.linkedin, external: true },
  { key: 'github', label: 'GitHub', icon: Github, href: personal.social.github, external: true },
  { key: 'email', label: `Email ${personal.email}`, icon: Mail, href: `mailto:${personal.email}`, external: false },
]

export default function SocialLinks({ className = '' }) {
  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {links.map(({ key, label, icon: Icon, href, external }) => (
        <li key={key}>
          <a
            href={href}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            aria-label={label}
            title={label}
            className="icon-button h-10 w-10"
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  )
}
