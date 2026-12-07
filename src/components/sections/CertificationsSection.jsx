import { motion } from 'framer-motion'
import { Award } from 'lucide-react'
import { CERTIFICATIONS } from '../../data/portfolioData'
import { SectionHeader } from '../common/SectionHeader'

export function CertificationsSection() {
  const cert = CERTIFICATIONS[0]

  return (
    <section id="certifications" className="relative scroll-mt-24 px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Certifications"
          title="Verified"
          highlight="Achievement"
          description="Recognized academic credential demonstrating structured programming proficiency."
          align="center"
        />

        <div className="mt-12 flex justify-center">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="glass-lavender glass-lavender-hover relative w-full max-w-xl overflow-hidden rounded-3xl p-7 sm:p-9"
          >
            <div
              className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full bg-gradient-to-br from-[#DDD6FE]/60 to-[#FBCFE8]/60 blur-2xl"
              aria-hidden="true"
            />

            <div className="relative flex flex-wrap items-center justify-between gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#3B1D47] via-[#7C3AED] to-[#C76D92] text-white shadow-md">
                <Award className="h-7 w-7" />
              </div>

              <span className="rounded-full border border-[#C76D92]/35 bg-gradient-to-r from-[#F5EEFF] to-[#FCE7F3] px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#3B1D47] shadow-2xs">
                Achievement: {cert.achievement}
              </span>
            </div>

            <div className="relative mt-6">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#7C3AED]">
                {cert.issuer}
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#2D1635] sm:text-3xl">
                {cert.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5C4366] sm:text-base">
                {cert.summary}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
