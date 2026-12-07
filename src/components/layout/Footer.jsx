import { ArrowUp, Mail } from 'lucide-react'
import { PROFILE } from '../../data/portfolioData'
import { GitHubIcon, LinkedInIcon } from '../common/BrandIcons'

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative border-t border-[#C76D92]/20 bg-[#F4EAFF]/80 px-4 py-10 backdrop-blur-md sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-base font-bold text-[#2D1635]">{PROFILE.name}</p>
          <p className="mt-1 text-xs text-[#5C4366]">{PROFILE.professionalTitle}</p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Send email to Manaswini"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#C76D92]/25 bg-white/80 text-[#3B1D47] transition-all hover:border-[#7C3AED]/45 hover:text-[#7C3AED]"
          >
            <Mail className="h-4 w-4" />
          </a>

          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#C76D92]/25 bg-white/80 text-[#3B1D47] transition-all hover:border-[#7C3AED]/45 hover:text-[#7C3AED]"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#C76D92]/25 bg-white/80 text-[#3B1D47] transition-all hover:border-[#7C3AED]/45 hover:text-[#7C3AED]"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="ml-2 inline-flex items-center gap-1.5 rounded-xl border border-[#C76D92]/25 bg-white/80 px-3.5 py-2 text-xs font-semibold text-[#2D1635] transition-all hover:border-[#7C3AED]/45 hover:text-[#7C3AED]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Top
          </button>
        </div>
      </div>
    </footer>
  )
}
