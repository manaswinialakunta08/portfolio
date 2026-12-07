import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, CheckCircle2, ExternalLink, Sparkles } from 'lucide-react'
import { PROJECTS } from '../../data/portfolioData'
import { GitHubIcon } from '../common/BrandIcons'
import { SectionHeader } from '../common/SectionHeader'
import { ProjectModal } from './ProjectModal'

function TiltProjectCard({ project, index, onSelect }) {
  const prefersReducedMotion = useReducedMotion()
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 })

  const handleMouseMove = (e) => {
    if (prefersReducedMotion) return
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    setTilt({
      rotateX: (0.5 - py) * 7,
      rotateY: (px - 0.5) * 7,
    })
  }

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      style={{ perspective: 1100 }}
      className="h-full"
    >
      <motion.article
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{ rotateX: tilt.rotateX, rotateY: tilt.rotateY }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        className="glass-lavender glass-lavender-hover group flex h-full flex-col overflow-hidden rounded-3xl"
      >
        {/* Visual Preview */}
        <div className="relative aspect-video overflow-hidden bg-[#F7F0FF]">
          <img
            src={project.image}
            alt={project.imageAlt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white/60 via-transparent to-transparent" />
          <span className="absolute left-4 top-4 rounded-full border border-[#C76D92]/30 bg-white/85 px-3 py-1 font-mono text-[11px] font-medium text-[#3B1D47] shadow-2xs backdrop-blur-md">
            {project.category}
          </span>
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-display text-xl font-bold text-[#2D1635] transition-colors group-hover:text-[#7C3AED]">
            {project.title}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-[#5C4366]">{project.description}</p>

          <ul className="mt-4 space-y-1.5">
            {project.highlights.slice(0, 3).map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-xs leading-relaxed text-[#4A235A]"
              >
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C76D92]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-lg border border-[#C76D92]/20 bg-white/85 px-2.5 py-1 font-mono text-[11px] font-medium text-[#4A235A]"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Actions */}
          <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-[#C76D92]/20 pt-5 mt-6">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#7C3AED]/30 bg-[#F5EEFF] px-3.5 py-2 text-xs font-semibold text-[#5B21B6] transition-all hover:border-[#7C3AED]/55 hover:bg-[#EDE5FF]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>View Project</span>
            </button>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#3B1D47] via-[#7C3AED] to-[#C76D92] px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-transform hover:scale-[1.03]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Live Demo</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#3B1D47] via-[#7C3AED] to-[#C76D92] px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-transform hover:scale-[1.03]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub Repository</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </motion.article>
    </motion.div>
  )
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null)

  return (
    <section id="projects" className="relative scroll-mt-24 px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Featured Projects"
          title="Intelligent Systems &"
          highlight="Interactive 3D Experiences"
          description="Projects spanning AI-powered mental wellness, predictive maintenance, and interactive 3D visual discovery."
        />

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {PROJECTS.map((project, idx) => (
            <TiltProjectCard
              key={project.id}
              project={project}
              index={idx}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  )
}
