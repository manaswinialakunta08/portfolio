import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, CheckCircle2, ExternalLink, X } from 'lucide-react'
import { GitHubIcon } from '../common/BrandIcons'

export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2D1635]/45 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-lavender relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white/95 shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C76D92]/30 bg-white/90 text-[#2D1635] shadow-sm transition-colors hover:border-[#7C3AED]/50 hover:text-[#7C3AED]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-video w-full overflow-hidden bg-[#F7F0FF]">
              <img
                src={project.image}
                alt={project.imageAlt}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white/75 via-transparent to-transparent" />
              <span className="absolute bottom-4 left-6 rounded-full border border-[#C76D92]/30 bg-white/90 px-3.5 py-1 font-mono text-xs font-medium text-[#4A235A] shadow-xs backdrop-blur-md">
                {project.category}
              </span>
            </div>

            <div className="p-6 sm:p-8">
              <h3
                id="project-modal-title"
                className="font-display text-2xl font-bold text-[#2D1635] sm:text-3xl"
              >
                {project.title}
              </h3>

              <p className="mt-4 text-base leading-relaxed text-[#4A235A]">{project.description}</p>

              <div className="mt-6">
                <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-[#7C3AED]">
                  Project Highlights
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#5C4366]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C76D92]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-[#6E5378]">
                  Focus &amp; Technologies
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-xl border border-[#C76D92]/25 bg-[#FBF6FF] px-3 py-1 font-mono text-xs font-medium text-[#3B1D47]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#C76D92]/20 pt-5">
                <div className="flex flex-wrap items-center gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#3B1D47] via-[#7C3AED] to-[#C76D92] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-transform hover:scale-[1.02]"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>Live Demo</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#3B1D47] via-[#7C3AED] to-[#C76D92] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-transform hover:scale-[1.02]"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      <span>GitHub Repository</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl border border-[#C76D92]/30 bg-white px-4 py-2 text-sm font-semibold text-[#2D1635] transition-colors hover:border-[#7C3AED]/45"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
