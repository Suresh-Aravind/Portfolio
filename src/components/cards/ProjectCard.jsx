import { ArrowUpRight, ExternalLink, Github } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function ProjectCard({ project }) {
  return (
    <article className="surface-card group flex h-full flex-col p-6 transition duration-300 hover:-translate-y-1 hover:border-sky-300/25">
      <div className="flex items-center justify-between gap-4">
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-300">{project.categoryLabel}</span>
        <span className="font-heading text-sm font-semibold text-slate-600">{project.number}</span>
      </div>

      <h3 className="mt-5 font-heading text-xl font-semibold leading-snug text-white">{project.title}</h3>
      {project.institution && <p className="mt-2 text-sm font-medium text-emerald-300">{project.institution}</p>}
      <p className="mt-3 text-sm leading-6 text-slate-400">{project.description}</p>

      {project.keyResult && (
        <div className="mt-5 border-l-2 border-sky-300/60 pl-4">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Outcome</p>
          <p className="mt-1 text-sm leading-6 text-slate-300">{project.keyResult}</p>
        </div>
      )}

      {project.technologies?.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.slice(0, 4).map((tech) => (
            <span key={tech} className="skill-chip">{tech}</span>
          ))}
        </div>
      )}

      <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
        {project.hasCaseStudy && (
          <Link
            to={`/projects/${project.id}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-sky-200"
          >
            {project.caseStudyLabel || 'View case study'}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        )}
        <div className="ml-auto flex items-center gap-2">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} on GitHub`}
              className="icon-button"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={project.liveLabel || `Open ${project.title}`}
              className="icon-button"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
