import { MotionConfig } from 'framer-motion'
import { CursorGlow } from './components/common/CursorGlow'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { HeroSection } from './components/sections/HeroSection'
import { AboutSection } from './components/sections/AboutSection'
import { SkillsSection } from './components/sections/SkillsSection'
import { ProjectsSection } from './components/sections/ProjectsSection'
import { EducationSection } from './components/sections/EducationSection'
import { CertificationsSection } from './components/sections/CertificationsSection'
import { ContactSection } from './components/sections/ContactSection'

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-gradient-to-b from-[#F9F4FF] via-[#FFF4F9] to-[#F6EEFF] text-[#2D1635]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-[#3B1D47] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <CursorGlow />
        <Navbar />

        <main id="main-content" className="relative z-10">
          {/* Ambient soft lavender-rose atmospheric divider */}
          <div
            className="pointer-events-none absolute inset-x-0 top-[115vh] h-[640px] opacity-70"
            style={{
              background:
                'radial-gradient(ellipse 65% 45% at 50% 50%, rgba(244, 114, 182, 0.12), transparent)',
            }}
            aria-hidden="true"
          />

          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <EducationSection />
          <CertificationsSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  )
}

export default App
