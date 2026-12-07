import { motion } from 'framer-motion'

export function SectionHeader({ eyebrow, title, highlight, description, align = 'left' }) {
  const alignClasses = align === 'center' ? 'text-center mx-auto' : 'text-left'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`max-w-2xl ${alignClasses}`}
    >
      <div
        className={`inline-flex items-center gap-2 rounded-full border border-[#C76D92]/30 bg-white/80 px-3.5 py-1 text-xs font-mono uppercase tracking-[0.2em] text-[#7C3AED] shadow-sm ${
          align === 'center' ? 'justify-center' : ''
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#C76D92]" aria-hidden="true" />
        {eyebrow}
      </div>

      <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#2D1635] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
        {title}{' '}
        {highlight && (
          <span className="bg-gradient-to-r from-[#7C3AED] via-[#C76D92] to-[#9333EA] bg-clip-text text-transparent">
            {highlight}
          </span>
        )}
      </h2>

      {description && (
        <p className="mt-4 text-base leading-relaxed text-[#5C4366] sm:text-lg">{description}</p>
      )}
    </motion.div>
  )
}
