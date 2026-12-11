import { Code2, Database, Layers3, Smartphone, Sparkles, TestTube2 } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'

const skillIcons = {
  code: Code2,
  database: Database,
  layers: Layers3,
  mobile: Smartphone,
  sparkles: Sparkles,
  testing: TestTube2,
}

export default function SkillsSection({ description, skillGroups }) {
  return (
    <section className="skills-section section-wrap section-block" id="skills">
      <SectionHeader
        number="02"
        eyebrow="Tech stack"
        title={<>Tools &amp; <span>technologies.</span></>}
        description={description}
      />
      <div className="skills-grid">
        {skillGroups.map(({ icon, title, items }, index) => {
          const Icon = skillIcons[icon]
          return (
            <article className={`skill-card glass-card reveal skill-card-${index + 1}`} key={title}>
              <div className="skill-card-top">
                <span className="skill-icon"><Icon size={18} /></span>
                <span className="skill-index">0{index + 1}</span>
              </div>
              <h3>{title}</h3>
              <div className="skill-tags">{items.map((item) => <span key={item}>{item}</span>)}</div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
