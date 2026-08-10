import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ExternalLink, Github } from 'lucide-react'
import Seo from '../components/common/Seo'
import GlassPanel from '../components/common/GlassPanel'
import { getProjectById } from '../data/projects'
import NotFound from './NotFound'

function DetailSection({ title, children }) {
  return (
    <GlassPanel className="p-6 sm:p-7">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ink-muted">{title}</p>
      <div className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">{children}</div>
    </GlassPanel>
  )
}

export default function ProjectDetails() {
  const { projectId } = useParams()
  const project = getProjectById(projectId)

  if (!project) {
    return <NotFound />
  }

  return (
    <>
      <Seo title={`${project.title} | SURESH ARAVIND R`} description={project.description} path={`/projects/${project.id}`} />

      <article className="relative py-28 sm:py-32">
        <div className="container-shell">
          <Link
            to="/#work"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted transition-colors duration-200 hover:text-accent-blue"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Projects
          </Link>

          <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
            <GlassPanel className="overflow-hidden border border-white/8">
              <img src={project.image} alt={project.title} className="aspect-[16/10] w-full object-cover" />
            </GlassPanel>

            <GlassPanel className="flex flex-col gap-5 p-6 sm:p-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent-blue">{project.categoryLabel}</p>
                <h1 className="mt-3 font-heading text-3xl font-semibold text-ink sm:text-4xl">{project.title}</h1>
              </div>

              <p className="text-base leading-relaxed text-ink-muted">{project.description}</p>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted">Technologies</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-ink-muted">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-2.5 text-sm font-medium text-ink-muted transition-colors duration-200 hover:border-accent-blue/50 hover:text-accent-blue"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  GitHub
                </a>
                <a
                  href={project.liveUrl || project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent-blue to-accent-emerald px-5 py-2.5 font-heading text-sm font-semibold text-base"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  View Project
                </a>
              </div>
            </GlassPanel>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <DetailSection title="Problem">{project.problem}</DetailSection>
            <DetailSection title="Solution">{project.solution}</DetailSection>
            <DetailSection title="Objectives">
              <ul className="space-y-2">
                {project.objectives.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-accent-blue" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </DetailSection>
            <DetailSection title="Workflow">
              <ol className="space-y-2">
                {project.workflow.map((step, index) => (
                  <li key={step} className="flex items-start gap-2">
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-blue/15 text-[0.65rem] font-semibold text-accent-blue">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </DetailSection>
            <DetailSection title="Challenges">
              <ul className="space-y-2">
                {project.challenges.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-accent-blue" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </DetailSection>
            <DetailSection title="Outcomes">{project.outcomes.join(' ')}</DetailSection>
          </div>
        </div>
      </article>
    </>
  )
}
