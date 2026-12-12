import { useState } from 'react'
import ProjectCard from '../components/ProjectCard'
import SectionHeader from '../components/SectionHeader'
import DetailModal from '../components/DetailModal'
import ArrowUpRightIcon from '../components/ArrowUpRightIcon'

export default function ProjectsSection({ github, projects }) {
  const [selectedProject, setSelectedProject] = useState(null)

  return (
    <section className="projects-section section-wrap section-block" id="projects">
      <SectionHeader
        number="03"
        eyebrow="Project"
        title={<>Projects I&apos;ve <span>worked on</span></>}
        description="A selection of academic and personal projects—each one a chance to learn something new."
      />
      <div className="projects-grid">
        {projects.map((project, index) => (
          <ProjectCard
            index={index}
            key={project.name}
            onOpen={setSelectedProject}
            project={project}
          />
        ))}
      </div>
      <div className="github-cta reveal">
        <h3>For more of my works, visit my GitHub</h3>
        <a className="github-cta-button" href={github} target="_blank" rel="noreferrer">
          <svg className="github-brand-icon" aria-hidden="true" focusable="false">
            <use href="/icons.svg#github-icon" />
          </svg>
          <span>View on GitHub</span>
          <ArrowUpRightIcon />
        </a>
      </div>
      {selectedProject && (
        <DetailModal
          github={github}
          item={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  )
}
