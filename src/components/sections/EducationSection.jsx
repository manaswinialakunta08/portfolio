import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { EDUCATION_TIMELINE } from '../../data/portfolioData'
import { SectionHeader } from '../common/SectionHeader'

export function EducationSection() {
  return (
    <section id="education" className="relative scroll-mt-24 px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Education"
          title="Academic"
          highlight="Journey"
          description="Consistent academic performance across Computer Science, mathematics, and foundational schooling."
        />

        <div className="relative mt-14 max-w-3xl pl-8 sm:pl-11">
          {/* Vertical Timeline Line */}
          <div
            className="absolute bottom-3 left-3 top-3 w-0.5 rounded-full bg-gradient-to-b from-[#7C3AED] via-[#C76D92] to-[#DDD6FE] sm:left-4"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {EDUCATION_TIMELINE.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative"
              >
                {/* Timeline Node */}
                <span
                  className={`absolute -left-[26px] top-7 flex h-5 w-5 items-center justify-center rounded-full border-2 sm:-left-[34px] ${
                    item.isCurrent
                      ? 'border-[#7C3AED] bg-white shadow-[0_0_16px_rgba(124,58,237,0.45)]'
                      : 'border-[#C76D92] bg-white'
                  }`}
                  aria-hidden="true"
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      item.isCurrent ? 'bg-[#7C3AED]' : 'bg-[#C76D92]'
                    }`}
                  />
                </span>

                <div className="glass-lavender glass-lavender-hover rounded-3xl p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span
                      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono text-xs font-medium ${
                        item.isCurrent
                          ? 'bg-gradient-to-r from-[#EDE5FF] to-[#FCE7F3] text-[#4A235A] border border-[#7C3AED]/25'
                          : 'border border-[#C76D92]/25 bg-white/80 text-[#5C4366]'
                      }`}
                    >
                      <GraduationCap className="h-3.5 w-3.5 text-[#7C3AED]" />
                      {item.stage}
                    </span>

                    <div className="rounded-xl border border-[#C76D92]/30 bg-gradient-to-r from-[#F5EEFF] to-[#FFF0F6] px-3.5 py-1.5 font-mono text-xs font-bold text-[#2D1635]">
                      {item.scoreLabel}: {item.scoreValue}
                    </div>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-[#2D1635] sm:text-2xl">
                    {item.degree}
                  </h3>
                  <p className="mt-1.5 text-sm font-semibold text-[#7C3AED]">{item.institution}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
