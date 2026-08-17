import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ExternalLink, Github } from 'lucide-react'
import Seo from '../components/common/Seo'
import GlassPanel from '../components/common/GlassPanel'
import ProjectVisual from '../components/cards/ProjectVisual'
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
            to="/#projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted transition-colors duration-200 hover:text-accent-blue"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to projects
          </Link>

          <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
            {project.image ? (
              <GlassPanel className="overflow-hidden border border-white/8">
                <img src={project.image} alt={project.title} className="aspect-[16/10] w-full object-cover" />
              </GlassPanel>
            ) : (
              <ProjectVisual
                category={project.category}
                number={project.number}
                className="min-h-[280px] lg:min-h-full"
              />
            )}

            <GlassPanel className="flex flex-col gap-5 p-6 sm:p-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent-blue">{project.categoryLabel}</p>
                <h1 className="mt-3 font-heading text-3xl font-semibold text-ink sm:text-4xl">{project.title}</h1>
                {project.institution && <p className="mt-2 text-sm font-medium text-accent-emerald">{project.institution}</p>}
              </div>

              <p className="text-base leading-relaxed text-ink-muted">{project.description}</p>

              {project.technologies?.length > 0 && (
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
              )}

              {(project.githubUrl || project.liveUrl) && (
                <div className="flex flex-wrap gap-3 pt-2">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-2.5 text-sm font-medium text-ink-muted transition-colors duration-200 hover:border-accent-blue/50 hover:text-accent-blue"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      GitHub
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent-blue to-accent-emerald px-5 py-2.5 font-heading text-sm font-semibold text-slate-950"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      {project.liveLabel || 'View Project'}
                    </a>
                  )}
                </div>
              )}
            </GlassPanel>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <DetailSection title="Problem">{project.problem}</DetailSection>
            <DetailSection title="Solution">{project.solution}</DetailSection>
            {project.objectives?.length > 0 && (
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
            )}
            {project.structure?.length > 0 && (
              <DetailSection title="Project Structure">
                <ol className="grid gap-3">
                  {project.structure.map((module, index) => (
                    <li key={module.title} className="rounded-xl border border-white/10 bg-white/[0.025] p-4">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-emerald/15 text-xs font-semibold text-accent-emerald">
                          {index + 1}
                        </span>
                        <p className="font-heading font-semibold text-ink">{module.title}</p>
                      </div>
                      <p className="mt-2 pl-8 text-sm leading-relaxed text-ink-muted">{module.detail}</p>
                    </li>
                  ))}
                </ol>
              </DetailSection>
            )}
            {project.workflow?.length > 0 && (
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
            )}
            {project.challenges?.length > 0 && (
              <DetailSection title="Challenges and Solutions">
                <ul className="space-y-4">
                  {project.challenges.map((item, index) => (
                    <li key={item}>
                      <div className="flex items-start gap-2 text-ink">
                        <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-accent-blue" aria-hidden="true" />
                        <span>{item}</span>
                      </div>
                      {project.challengeSolutions?.[index] && (
                        <p className="mt-1 pl-6 text-sm text-ink-muted">{project.challengeSolutions[index]}</p>
                      )}
                    </li>
                  ))}
                </ul>
              </DetailSection>
            )}
            {project.outcomes?.length > 0 && <DetailSection title="Outcomes">{project.outcomes.join(' ')}</DetailSection>}
            {project.lessons && <DetailSection title="Lessons Learned">{project.lessons}</DetailSection>}
          </div>
        </div>
      </article>
    </>
  )
}
