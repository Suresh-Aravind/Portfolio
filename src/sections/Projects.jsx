import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, ChevronUp } from 'lucide-react'
import SectionHeading from '../components/common/SectionHeading'
import ProjectCard from '../components/cards/ProjectCard'
import { projectFilters, projects } from '../data/projects'
import { cn } from '../utils/cn'

const INITIAL_PROJECT_COUNT = 6

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [showAll, setShowAll] = useState(false)

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projects
    return projects.filter((project) => project.category === activeFilter)
  }, [activeFilter])

  const visibleProjects = showAll ? filteredProjects : filteredProjects.slice(0, INITIAL_PROJECT_COUNT)
  const hasMore = filteredProjects.length > INITIAL_PROJECT_COUNT

  const selectFilter = (filter) => {
    setActiveFilter(filter)
    setShowAll(false)
  }

  return (
    <section id="projects" className="relative py-24 sm:py-28" aria-label="Project case studies">
      <div className="container-shell">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <SectionHeading
            label="Case studies"
            title="Systems, analysis and practical problem-solving"
            subtitle="Selected projects showing how I move from a business need to a structured, usable solution."
          />

          <div className="flex flex-wrap gap-2 lg:justify-end" role="group" aria-label="Filter projects by category">
            {projectFilters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => selectFilter(filter)}
                aria-pressed={activeFilter === filter}
                className={cn(
                  'rounded-full border px-4 py-2 text-sm font-medium transition',
                  activeFilter === filter
                    ? 'border-sky-300 bg-sky-300 text-slate-950'
                    : 'border-white/10 bg-white/[0.025] text-slate-400 hover:border-white/20 hover:text-white'
                )}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3"
          >
            {visibleProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </motion.div>
        </AnimatePresence>

        {hasMore && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((value) => !value)}
              className="button-secondary"
              aria-expanded={showAll}
            >
              {showAll ? <ChevronUp className="h-4 w-4" aria-hidden="true" /> : <ChevronDown className="h-4 w-4" aria-hidden="true" />}
              {showAll ? 'Show fewer projects' : `Show all ${filteredProjects.length} projects`}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
