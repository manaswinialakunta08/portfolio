import { lazy, Suspense, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ChevronDown, Move3d, Sparkles } from 'lucide-react'
import { PROFILE } from '../../data/portfolioData'
import { GitHubIcon, LinkedInIcon } from '../common/BrandIcons'
import { CanvasErrorBoundary } from '../common/CanvasErrorBoundary'
import { isWebGLAvailable } from '../../utils/webgl'

const HeroNeuralScene = lazy(() => import('../three/HeroNeuralScene'))

function HeroFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="glass-lavender relative aspect-square w-full max-w-[380px] overflow-hidden rounded-3xl p-2 shadow-2xl">
        <img
          src="/images/hero-model.jpg"
          alt="3D Data Science and Machine Learning Analytics Visualization"
          className="h-full w-full rounded-2xl object-cover"
        />
      </div>
    </div>
  )
}

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion()
  const [webglReady] = useState(() => isWebGLAvailable())

  const scrollToSection = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-gradient-to-br from-[#F9F4FF] via-[#FFF1F7] to-[#F3EAFF] pt-28 pb-20 lg:pt-24"
    >
      {/* Subtle architectural grid and soft pastel light orbs */}
      <div className="bg-lavender-grid pointer-events-none absolute inset-0 opacity-75" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 78% 42%, rgba(196, 181, 253, 0.36), transparent 44%), radial-gradient(circle at 82% 76%, rgba(251, 207, 232, 0.45), transparent 46%), radial-gradient(circle at 15% 24%, rgba(233, 213, 255, 0.35), transparent 48%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-24 bg-gradient-to-t from-[#F9F4FF] to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="glass-lavender inline-flex flex-wrap items-center gap-2 rounded-full px-4 py-1.5 text-xs font-mono text-[#4A235A]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#C76D92]" aria-hidden="true" />
              <span className="font-semibold text-[#2D1635]">{PROFILE.greeting}</span>
              <span className="text-[#C76D92]">•</span>
              <span className="text-[#5C4366]">Data Science &amp; AI</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#7C3AED] sm:text-sm"
            >
              {PROFILE.professionalTitle}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[#2D1635] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.09]"
            >
              Exploring Data.{' '}
              <span className="bg-gradient-to-r from-[#7C3AED] via-[#C76D92] to-[#9D4EDD] bg-clip-text text-transparent">
                Building Intelligence.
              </span>{' '}
              Creating Impact.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-xl text-base font-medium leading-relaxed text-[#4A235A] sm:text-lg"
            >
              {PROFILE.supportingText}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 max-w-xl text-sm leading-relaxed text-[#5C4366] sm:text-base"
            >
              {PROFILE.introduction}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#3B1D47] via-[#7C3AED] to-[#C76D92] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_34px_-10px_rgba(124,58,237,0.45)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_18px_40px_-8px_rgba(199,109,146,0.55)]"
              >
                <span>Explore My Projects</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="glass-lavender inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-[#2D1635] transition-all duration-300 hover:border-[#7C3AED]/45 hover:bg-white"
              >
                Contact Me
              </button>

              <div className="flex items-center gap-2.5 pl-1">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Manaswini's GitHub profile"
                  title="GitHub"
                  className="glass-lavender inline-flex h-11 w-11 items-center justify-center rounded-xl text-[#2D1635] transition-all duration-200 hover:border-[#7C3AED]/50 hover:text-[#7C3AED]"
                >
                  <GitHubIcon className="h-5 w-5" />
                </a>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Manaswini's LinkedIn profile"
                  title="LinkedIn"
                  className="glass-lavender inline-flex h-11 w-11 items-center justify-center rounded-xl text-[#2D1635] transition-all duration-200 hover:border-[#C76D92]/60 hover:text-[#C76D92]"
                >
                  <LinkedInIcon className="h-5 w-5" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Interactive 3D Model Stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-6"
          >
            <div className="relative mx-auto h-[370px] w-full max-w-[540px] sm:h-[450px] lg:h-[520px]">
              {/* Soft halo behind 3D canvas */}
              <div
                className="pointer-events-none absolute inset-8 rounded-full bg-gradient-to-tr from-[#DDD6FE]/70 via-[#FBCFE8]/65 to-[#E9D5FF]/70 blur-3xl"
                aria-hidden="true"
              />

              {webglReady ? (
                <CanvasErrorBoundary fallback={<HeroFallback />}>
                  <Suspense fallback={<HeroFallback />}>
                    <HeroNeuralScene reducedMotion={!!prefersReducedMotion} />
                  </Suspense>
                </CanvasErrorBoundary>
              ) : (
                <HeroFallback />
              )}

              {/* Subtle 3D interaction badge */}
              <div className="glass-lavender pointer-events-none absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium text-[#4A235A]">
                <Move3d className="h-3.5 w-3.5 text-[#7C3AED]" aria-hidden="true" />
                <span>Interactive 3D Model • Drag to rotate</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Smooth Scrolling Indicator */}
      <motion.button
        type="button"
        onClick={() => scrollToSection('about')}
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.6 }}
        className="group absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 text-xs font-mono tracking-widest text-[#6E5378] transition-colors hover:text-[#7C3AED]"
      >
        <span className="uppercase">Scroll</span>
        <motion.span
          animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="h-4 w-4 text-[#C76D92]" />
        </motion.span>
      </motion.button>
    </section>
  )
}
