import { motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react'
import { Link } from 'react-router-dom'
import GlassPanel from '../common/GlassPanel'
import ProjectVisual from './ProjectVisual'
import { cn } from '../../utils/cn'

export default function ProjectFeature({ project, reverse = false, fullWidth = false }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
    >
      <GlassPanel
        className={cn(
          'grid gap-8 p-6 sm:p-8 lg:gap-10',
          fullWidth ? 'lg:grid-cols-[1.1fr_1fr]' : 'lg:grid-cols-2',
          reverse && 'lg:[&>*:first-child]:order-2'
        )}
      >
        <ProjectVisual category={project.category} number={project.number} className="min-h-[220px] lg:min-h-[280px]" />

        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-wide text-accent-blue">
            <span>{project.categoryLabel}</span>
            <span className="text-ink-muted/40">/</span>
            <span className="text-ink-muted">Project {project.number}</span>
          </div>

          <h3 className="font-heading text-2xl font-semibold text-ink sm:text-[1.7rem]">{project.title}</h3>
          {project.institution && <p className="-mt-2 text-sm font-medium text-accent-emerald">{project.institution}</p>}
          {project.descriptionLinksToCaseStudy ? (
            <Link
              to={`/projects/${project.id}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open the ${project.title} project description in a new tab`}
              className="rounded-lg text-sm leading-relaxed text-ink-muted transition-colors duration-200 hover:text-accent-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue/70 sm:text-base"
            >
              {project.description}
            </Link>
          ) : (
            <p className="text-sm leading-relaxed text-ink-muted sm:text-base">{project.description}</p>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">Problem</p>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted">{project.problem}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">Solution</p>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted">{project.solution}</p>
            </div>
          </div>

          {project.technologies?.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-ink-muted/15 px-3 py-1 text-xs font-medium text-ink-muted"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}

          <div className="flex items-start gap-2 rounded-xl bg-accent-emerald/10 p-3 text-sm text-ink">
            <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-accent-emerald" aria-hidden="true" />
            <span>{project.keyResult}</span>
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-3">
            {project.hasCaseStudy && (
              <Link
                to={`/projects/${project.id}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.caseStudyLabel || 'View Case Study'} for ${project.title} (opens in a new tab)`}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent-blue to-accent-emerald px-5 py-2.5 font-heading text-sm font-semibold text-slate-950"
              >
                {project.caseStudyLabel || 'View Case Study'}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-ink-muted/25 px-5 py-2.5 text-sm font-medium text-ink transition-colors duration-200 hover:border-accent-blue/50"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                GitHub
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-ink-muted/25 px-5 py-2.5 text-sm font-medium text-ink transition-colors duration-200 hover:border-accent-blue/50"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                {project.liveLabel || 'Live Preview'}
              </a>
            )}
          </div>
        </div>
      </GlassPanel>
    </motion.article>
  )
}
