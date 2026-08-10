import { motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react'
import { Link } from 'react-router-dom'
import GlassPanel from '../common/GlassPanel'
import ProjectVisual from './ProjectVisual'

export default function ProjectCard({ project }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="h-full"
    >
      <GlassPanel className="flex h-full flex-col gap-4 p-5">
        <ProjectVisual category={project.category} number={project.number} className="min-h-[150px]" />

        <div className="flex flex-wrap items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-wide text-accent-blue">
          <span>{project.categoryLabel}</span>
        </div>

        <h3 className="font-heading text-lg font-semibold text-ink">{project.title}</h3>
        {project.institution && <p className="-mt-2 text-xs font-medium text-accent-emerald">{project.institution}</p>}
        {project.descriptionLinksToCaseStudy ? (
          <Link
            to={`/projects/${project.id}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open the ${project.title} project description in a new tab`}
            className="rounded-lg text-sm leading-relaxed text-ink-muted transition-colors duration-200 hover:text-accent-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue/70"
          >
            {project.description}
          </Link>
        ) : (
          <p className="text-sm leading-relaxed text-ink-muted">{project.description}</p>
        )}

        {project.technologies?.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-ink-muted/15 px-2.5 py-1 text-[0.65rem] font-medium text-ink-muted"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
          {project.hasCaseStudy && (
            <Link
              to={`/projects/${project.id}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.caseStudyLabel || 'Case Study'} for ${project.title} (opens in a new tab)`}
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-accent-blue to-accent-emerald px-4 py-2 font-heading text-xs font-semibold text-base"
            >
              {project.caseStudyLabel || 'Case Study'}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} on GitHub`}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-ink-muted/20 text-ink-muted transition-colors duration-200 hover:border-accent-blue/50 hover:text-accent-blue"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={project.liveLabel || `${project.title} live preview`}
              className="inline-flex h-8 items-center justify-center gap-1.5 rounded-full border border-ink-muted/20 px-3 text-xs font-medium text-ink-muted transition-colors duration-200 hover:border-accent-blue/50 hover:text-accent-blue"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              {project.liveLabel || 'Live Preview'}
            </a>
          )}
        </div>
      </GlassPanel>
    </motion.article>
  )
}
