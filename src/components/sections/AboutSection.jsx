import { lazy, Suspense, useState } from 'react'
import { motion } from 'framer-motion'
import { Compass, GraduationCap, Sparkles } from 'lucide-react'
import { INTEREST_AREAS, PROFILE } from '../../data/portfolioData'
import { CanvasErrorBoundary } from '../common/CanvasErrorBoundary'
import { isWebGLAvailable } from '../../utils/webgl'
import { SectionHeader } from '../common/SectionHeader'

const DataLatticeScene = lazy(() => import('../three/DataLatticeScene'))

function LatticeFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="h-36 w-36 rounded-full border border-[#C76D92]/35 bg-gradient-to-br from-[#EDE5FF] via-[#FCE7F3] to-[#DDD6FE]" />
    </div>
  )
}

export function AboutSection() {
  const [selectedInterest, setSelectedInterest] = useState(INTEREST_AREAS[0])
  const [webglReady] = useState(() => isWebGLAvailable())

  return (
    <section id="about" className="relative scroll-mt-24 px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="About Me"
          title="Curious About Patterns,"
          highlight="Driven by Intelligence"
          description="Building strong foundations in Computer Science, statistical reasoning, and applied Machine Learning."
        />

        <div className="mt-14 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Concise Professional Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="space-y-6 lg:col-span-7"
          >
            <div className="glass-lavender rounded-3xl p-7 sm:p-8">
              <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-[#7C3AED]">
                <Sparkles className="h-4 w-4 text-[#C76D92]" />
                <span>Introduction</span>
              </div>
              <p className="mt-4 text-lg leading-relaxed text-[#2D1635]">
                {PROFILE.introduction}
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#5C4366]">
                I enjoy working across the full analytical workflow — from cleaning and exploring raw
                datasets to engineering features, comparing machine learning models, and building
                clean interactive interfaces that make intelligence accessible.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="glass-lavender rounded-2xl p-5">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#7C3AED]">
                  <GraduationCap className="h-4 w-4 text-[#C76D92]" />
                  <span>Academic Focus</span>
                </div>
                <p className="mt-2 font-display text-base font-bold text-[#2D1635]">
                  B.Tech – Computer Science &amp; Engineering
                </p>
                <p className="mt-1 text-sm text-[#5C4366]">Vardhaman College of Engineering</p>
              </div>

              <div className="glass-lavender rounded-2xl p-5">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#C76D92]">
                  <Compass className="h-4 w-4 text-[#7C3AED]" />
                  <span>Exploration Mindset</span>
                </div>
                <p className="mt-2 font-display text-base font-bold text-[#2D1635]">
                  Data, ML &amp; Foundational AI
                </p>
                <p className="mt-1 text-sm text-[#5C4366]">
                  Combining classical Machine Learning with foundational Deep Learning concepts.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Interactive 3D Object & Core Interests */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass-lavender rounded-3xl p-6 lg:col-span-5"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#7C3AED]">
                Interactive 3D Lattice
              </span>
              <span className="font-mono text-[11px] text-[#6E5378]">Drag to rotate</span>
            </div>

            <div className="relative mt-3 h-52 w-full overflow-hidden rounded-2xl border border-[#C76D92]/25 bg-gradient-to-br from-[#F7F0FF] via-[#FFF3F9] to-[#EFE6FF]">
              {webglReady ? (
                <CanvasErrorBoundary fallback={<LatticeFallback />}>
                  <Suspense fallback={<LatticeFallback />}>
                    <DataLatticeScene />
                  </Suspense>
                </CanvasErrorBoundary>
              ) : (
                <LatticeFallback />
              )}
            </div>

            <div className="mt-6">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#5C4366]">
                Areas of Interest
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {INTEREST_AREAS.map((area) => {
                  const isSelected = selectedInterest.id === area.id
                  return (
                    <button
                      key={area.id}
                      type="button"
                      onClick={() => setSelectedInterest(area)}
                      onMouseEnter={() => setSelectedInterest(area)}
                      className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all duration-200 ${
                        isSelected
                          ? 'bg-gradient-to-r from-[#3B1D47] via-[#7C3AED] to-[#C76D92] text-white shadow-sm'
                          : 'border border-[#C76D92]/25 bg-white/80 text-[#3B1D47] hover:border-[#7C3AED]/45 hover:bg-white'
                      }`}
                    >
                      {area.title}
                    </button>
                  )
                })}
              </div>

              <div className="mt-4 min-h-[4.5rem] rounded-2xl border border-[#C76D92]/20 bg-white/75 p-4">
                <p className="font-display text-sm font-bold text-[#2D1635]">
                  {selectedInterest.title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#5C4366]">
                  {selectedInterest.description}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
