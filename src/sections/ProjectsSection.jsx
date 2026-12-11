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
        title={<>Things I&apos;ve <span>built.</span></>}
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
      <a className="all-work-link" href={github} target="_blank" rel="noreferrer">
        More on GitHub <ArrowUpRightIcon />
      </a>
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
