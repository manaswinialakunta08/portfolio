import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react'
import { PROFILE } from '../../data/portfolioData'
import { GitHubIcon, LinkedInIcon } from '../common/BrandIcons'
import { SectionHeader } from '../common/SectionHeader'

export function ContactSection() {
  const [senderName, setSenderName] = useState('')
  const [senderOrg, setSenderOrg] = useState('')
  const [messageText, setMessageText] = useState('')
  const [copied, setCopied] = useState(false)

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      senderName
        ? `Portfolio Inquiry from ${senderName}${senderOrg ? ` (${senderOrg})` : ''}`
        : 'Data Science & ML Internship Inquiry',
    )
    const bodyContent = messageText.trim()
      ? `${messageText.trim()}\n\n— ${senderName || 'Visitor'}${senderOrg ? `, ${senderOrg}` : ''}`
      : `Hi ${PROFILE.name},\n\nI explored your portfolio and would love to connect regarding Data Science and Machine Learning opportunities.`
    return `mailto:${PROFILE.email}?subject=${subject}&body=${encodeURIComponent(bodyContent)}`
  }

  const handleCopyMessage = async () => {
    const formatted = [
      `To: ${PROFILE.name} <${PROFILE.email}>`,
      `From: ${senderName || 'Recruiter / Collaborator'}${senderOrg ? ` — ${senderOrg}` : ''}`,
      '',
      messageText.trim() ||
        `Hi ${PROFILE.name}, I explored your Data Science portfolio and would love to connect.`,
    ].join('\n')

    try {
      await navigator.clipboard.writeText(formatted)
      setCopied(true)
      setTimeout(() => setCopied(false), 2400)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden px-4 py-24 sm:px-6 lg:py-32"
      style={{
        background:
          'linear-gradient(135deg, #F3E9FF 0%, #FFEAF4 48%, #EFE5FF 100%)',
      }}
    >
      <div
        className="pointer-events-none absolute -left-24 top-12 h-80 w-80 rounded-full bg-[#DDD6FE]/55 blur-[100px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-8 h-80 w-80 rounded-full bg-[#FBCFE8]/65 blur-[100px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Contact"
          title="Let&apos;s Connect &"
          highlight="Create Impact Together"
          description="I welcome opportunities for Data Science internships, Machine Learning collaborations, and meaningful analytical projects."
        />

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="space-y-4 lg:col-span-5"
          >
            <div className="glass-lavender rounded-3xl p-6">
              <h3 className="font-display text-lg font-bold text-[#2D1635]">
                Thank you for exploring my work.
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5C4366]">
                Whether you&apos;re hiring for a Data Science or Machine Learning internship or
                would like to discuss a project idea, feel free to reach out directly through any
                channel below.
              </p>
            </div>

            <a
              href={`mailto:${PROFILE.email}`}
              className="glass-lavender glass-lavender-hover flex items-center justify-between rounded-2xl p-5"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#3B1D47] to-[#C76D92] text-white shadow-xs">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-xs uppercase tracking-wider text-[#6E5378]">Email</p>
                  <p className="mt-0.5 truncate text-sm font-semibold text-[#2D1635]">
                    {PROFILE.email}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#7C3AED]" />
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-lavender glass-lavender-hover flex items-center justify-between rounded-2xl p-5"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#7C3AED] to-[#C084FC] text-white shadow-xs">
                  <LinkedInIcon className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#6E5378]">
                    LinkedIn
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#2D1635]">
                    Manaswini Alakunta
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#7C3AED]" />
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-lavender glass-lavender-hover flex items-center justify-between rounded-2xl p-5"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#2D1635] text-white shadow-xs">
                  <GitHubIcon className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#6E5378]">
                    GitHub
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#2D1635]">
                    github.com/manaswinialakunta08
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#7C3AED]" />
            </a>
          </motion.div>

          {/* Interactive Message Composer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="glass-lavender rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <h3 className="font-display text-xl font-bold text-[#2D1635]">Send a Quick Note</h3>
            <p className="mt-1.5 text-sm text-[#5C4366]">
              Compose a message to open directly in your email client targeting{' '}
              <span className="font-mono font-medium text-[#7C3AED]">{PROFILE.email}</span>.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault()
                window.location.href = buildMailtoHref()
              }}
              className="mt-6 space-y-4"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-[#4A235A]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g. Hiring Manager"
                    className="w-full rounded-xl border border-[#C76D92]/25 bg-white/90 px-4 py-3 text-sm text-[#2D1635] placeholder-[#8E7399] transition-colors focus:border-[#7C3AED] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-org"
                    className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-[#4A235A]"
                  >
                    Organization / Role
                  </label>
                  <input
                    id="contact-org"
                    type="text"
                    value={senderOrg}
                    onChange={(e) => setSenderOrg(e.target.value)}
                    placeholder="e.g. Data Science Team"
                    className="w-full rounded-xl border border-[#C76D92]/25 bg-white/90 px-4 py-3 text-sm text-[#2D1635] placeholder-[#8E7399] transition-colors focus:border-[#7C3AED] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-[#4A235A]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder="Share internship opportunities, machine learning collaborations, or project feedback..."
                  className="w-full resize-none rounded-xl border border-[#C76D92]/25 bg-white/90 px-4 py-3 text-sm text-[#2D1635] placeholder-[#8E7399] transition-colors focus:border-[#7C3AED] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#3B1D47] via-[#7C3AED] to-[#C76D92] px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_-10px_rgba(124,58,237,0.45)] transition-transform hover:scale-[1.02]"
                >
                  <Send className="h-4 w-4" />
                  <span>Open in Email Client</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#C76D92]/30 bg-white/85 px-4 py-3 text-sm font-semibold text-[#2D1635] transition-colors hover:border-[#7C3AED]/45 hover:bg-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-600" />
                      <span className="text-emerald-700">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#7C3AED]" />
                      <span>Copy Note</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
