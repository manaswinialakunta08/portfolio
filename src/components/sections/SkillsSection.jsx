import { useState } from 'react'
import { motion } from 'framer-motion'
import { BarChart3, Code2, Cpu, Database, Network, Wrench } from 'lucide-react'
import { SKILL_CATEGORIES } from '../../data/portfolioData'
import { SectionHeader } from '../common/SectionHeader'

const CATEGORY_ICONS = {
  'programming-languages': Code2,
  'data-analysis': BarChart3,
  'machine-learning': Cpu,
  'deep-learning': Network,
  databases: Database,
  tools: Wrench,
}

const ACCENT_STYLES = {
  violet: {
    iconWrap: 'border-[#7C3AED]/25 bg-[#EDE5FF] text-[#6D28D9]',
    badge: 'border-[#7C3AED]/20 bg-[#F3EAFF] text-[#5B21B6]',
    dot: 'bg-[#7C3AED]',
    pillHover: 'hover:border-[#7C3AED]/45 hover:bg-[#F5EEFF]',
  },
  rose: {
    iconWrap: 'border-[#C76D92]/30 bg-[#FCE7F3] text-[#BE185D]',
    badge: 'border-[#C76D92]/25 bg-[#FFF1F7] text-[#9D174D]',
    dot: 'bg-[#C76D92]',
    pillHover: 'hover:border-[#C76D92]/50 hover:bg-[#FFF0F6]',
  },
  plum: {
    iconWrap: 'border-[#4A235A]/25 bg-[#F1E6F7] text-[#3B1D47]',
    badge: 'border-[#4A235A]/20 bg-[#F7EFFB] text-[#3B1D47]',
    dot: 'bg-[#4A235A]',
    pillHover: 'hover:border-[#4A235A]/40 hover:bg-[#F5ECFA]',
  },
}

export function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState('all')

  const visibleCategories =
    activeFilter === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeFilter)

  return (
    <section id="skills" className="relative scroll-mt-24 px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Technical Skills"
            title="Capabilities Across"
            highlight="Data, ML &amp; Engineering"
            description="Structured across programming, data analysis, machine learning, foundational deep learning, databases, and developer tooling."
          />

          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === 'all'}
              onClick={() => setActiveFilter('all')}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                activeFilter === 'all'
                  ? 'bg-gradient-to-r from-[#3B1D47] via-[#7C3AED] to-[#C76D92] text-white shadow-sm'
                  : 'border border-[#C76D92]/25 bg-white/75 text-[#3B1D47] hover:border-[#7C3AED]/45 hover:bg-white'
              }`}
            >
              All Sections
            </button>
            {SKILL_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === category.id}
                onClick={() => setActiveFilter(category.id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                  activeFilter === category.id
                    ? 'bg-gradient-to-r from-[#3B1D47] via-[#7C3AED] to-[#C76D92] text-white shadow-sm'
                    : 'border border-[#C76D92]/25 bg-white/75 text-[#3B1D47] hover:border-[#7C3AED]/45 hover:bg-white'
                }`}
              >
                {category.title}
              </button>
            ))}
          </div>
        </div>

        <div
          className={`mt-12 grid grid-cols-1 gap-6 ${
            visibleCategories.length === 1 ? 'max-w-3xl' : 'md:grid-cols-2'
          }`}
        >
          {visibleCategories.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2
            const style = ACCENT_STYLES[category.accent] || ACCENT_STYLES.violet

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="glass-lavender glass-lavender-hover rounded-3xl p-6 sm:p-7"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border ${style.iconWrap}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#6E5378]">
                        Section {category.code}
                      </span>
                      <h3 className="font-display text-lg font-bold text-[#2D1635] sm:text-xl">
                        {category.title}
                      </h3>
                    </div>
                  </div>

                  <span
                    className={`rounded-full border px-3 py-1 font-mono text-[11px] font-medium ${style.badge}`}
                  >
                    {category.levelNote}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#5C4366]">{category.subtitle}</p>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ y: -2 }}
                      transition={{ duration: 0.18 }}
                      className={`inline-flex items-center gap-2 rounded-xl border border-[#C76D92]/20 bg-white/85 px-3.5 py-2 text-xs font-semibold text-[#2D1635] shadow-2xs transition-colors sm:text-sm ${style.pillHover}`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} aria-hidden="true" />
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
