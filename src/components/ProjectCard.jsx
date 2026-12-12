import {
  ArrowRight,
  Code2,
  Database,
  Layers3,
  Moon,
  Send,
  Sparkles,
} from 'lucide-react'
import ArrowUpRightIcon from './ArrowUpRightIcon'

const projectIcons = {
  code: Code2,
  database: Database,
  layers: Layers3,
  moon: Moon,
  send: Send,
  sparkles: Sparkles,
}

export default function ProjectCard({ index, onOpen, project }) {
  const Icon = projectIcons[project.icon]

  return (
    <article className={`project-card reveal ${index === 0 ? 'project-featured' : ''}`}>
      <button
        className={`project-art art-${project.art}`}
        type="button"
        onClick={() => onOpen(project)}
        aria-label={`View details for ${project.name}`}
      >
        <div className="project-art-no">PROJECT / {String(index + 1).padStart(2, '0')}</div>
        {project.cardImage ? (
          <>
            <img className="project-art-image" src={project.cardImage} alt="" />
            <span className="project-art-image-shade" aria-hidden="true" />
            <span className="project-art-image-label">{project.wordmark}</span>
          </>
        ) : (
          <div className="project-art-visual">
            <span className="art-orb orb-a" />
            <span className="art-orb orb-b" />
            <span className={`art-symbol${project.logo ? ' art-symbol-with-logo' : ''}`}>
              {project.logo
                ? <img className="project-art-logo" src={project.logo} alt="" width="58" height="58" />
                : <Icon size={index === 0 ? 39 : 33} strokeWidth={1.4} />}
            </span>
            <span className="art-wordmark">{project.wordmark}</span>
          </div>
        )}
        <span className="project-open"><ArrowUpRightIcon /></span>
      </button>
      <div className="project-info">
        <div className="project-title-line">
          <div>
            <span className="project-category">{project.category}</span>
            <h3>{project.name}</h3>
          </div>
          <span className="project-note">{project.note}</span>
        </div>
        <p>{project.description}</p>
        <div className="project-footer">
          <div className="tech-tags">
            {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
          </div>
          <button className="details-link" type="button" onClick={() => onOpen(project)}>
            Details <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </article>
  )
}
