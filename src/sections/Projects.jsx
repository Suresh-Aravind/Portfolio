import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import SectionHeading from '../components/common/SectionHeading'
import ProjectFeature from '../components/cards/ProjectFeature'
import ProjectCard from '../components/cards/ProjectCard'
import { projectFilters, projects } from '../data/projects'
import { cn } from '../utils/cn'

function buildBlocks(list) {
  const blocks = []
  let i = 0
  while (i < list.length) {
    const project = list[i]
    if (project.layout === 'compact-pair') {
      const group = [project]
      if (list[i + 1] && list[i + 1].layout === 'compact-pair') {
        group.push(list[i + 1])
        i += 2
      } else {
        i += 1
      }
      blocks.push({ type: 'pair', key: group.map((p) => p.id).join('-'), projects: group })
    } else {
      blocks.push({ type: 'feature', key: project.id, project })
      i += 1
    }
  }
  return blocks
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projects
    return projects.filter((project) => project.category === activeFilter)
  }, [activeFilter])

  const blocks = useMemo(() => buildBlocks(filteredProjects), [filteredProjects])

  return (
    <section id="work" className="relative py-24 sm:py-28" aria-label="Featured projects">
      <div className="container-shell">
        <SectionHeading
          label="Featured Projects"
          title="Selected Work"
          subtitle="Projects where analysis, systems and problem-solving come together."
          className="mb-10"
        />

        <div className="mb-12 flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
          {projectFilters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
              className={cn(
                'rounded-full border px-5 py-2 font-heading text-sm font-medium transition-colors duration-200',
                activeFilter === filter
                  ? 'border-transparent bg-gradient-to-r from-accent-blue to-accent-emerald text-base'
                  : 'border-ink-muted/20 text-ink-muted hover:border-accent-blue/40 hover:text-ink'
              )}
            >
              {filter}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-8"
          >
            {blocks.map((block) =>
              block.type === 'feature' ? (
                <ProjectFeature
                  key={block.key}
                  project={block.project}
                  reverse={block.project.layout === 'content-left'}
                  fullWidth={block.project.layout === 'full-width'}
                />
              ) : (
                <div key={block.key} className="grid gap-6 sm:grid-cols-2">
                  {block.projects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                  ))}
                </div>
              )
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
