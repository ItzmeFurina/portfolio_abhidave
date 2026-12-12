import { useState } from 'react'
import './App.css'
import SiteFooter from './components/SiteFooter'
import SiteHeader from './components/SiteHeader'
import {
  achievements,
  education,
  navigation,
  profile,
  projects,
  resumeUrl,
  skillGroups,
  skillsDescription,
} from './data/portfolio'
import { certificates } from './data/certificates'
import useScrollReveal from './hooks/useScrollReveal'
import useTheme from './hooks/useTheme'
import CertificatesSection from './sections/CertificatesSection'
import ContactSection from './sections/ContactSection'
import EducationSection from './sections/EducationSection'
import HeroSection from './sections/HeroSection'
import ProjectsSection from './sections/ProjectsSection'
import SkillsSection from './sections/SkillsSection'
import PortfolioAssistant from './components/PortfolioAssistant'

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()

  useScrollReveal()

  return (
    <div className="site-shell">
      <SiteHeader
        menuOpen={menuOpen}
        navigation={navigation}
        onMenuClose={() => setMenuOpen(false)}
        onMenuToggle={() => setMenuOpen((isOpen) => !isOpen)}
        onThemeToggle={toggleTheme}
        theme={theme}
      />
      <main>
        <HeroSection profile={profile} />
        <EducationSection achievements={achievements} education={education} />
        <SkillsSection description={skillsDescription} skillGroups={skillGroups} />
        <ProjectsSection github={profile.github} projects={projects} />
        <CertificatesSection certificates={certificates} />
        <ContactSection profile={profile} />
      </main>
      <SiteFooter name={profile.shortName} />
      <PortfolioAssistant resumeUrl={resumeUrl} />
    </div>
  )
}
