import { Award, GraduationCap } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'

export default function EducationSection({ achievements, education }) {
  return (
    <section className="education-section section-wrap section-block" id="education">
      <SectionHeader
        number="01"
        eyebrow="Education"
        title={<>Academic <span>background.</span></>}
        description="My Information Technology studies and academic recognition at Cavite State University – Naic Campus."
      />
      <div className="education-grid">
        <article className="education-card glass-card reveal">
          <div className="education-icon"><GraduationCap size={21} /></div>
          <span className="card-kicker">CURRENTLY LEARNING</span>
          <h3>{education.degree}<br />in {education.field}</h3>
          <p>{education.school}<br />{education.campus}</p>
          <div className="education-meta">
            <span>{education.startYear} — Present</span>
            <span className="education-dot" />
            <span>Expected {education.expectedGraduation}</span>
          </div>
        </article>
        <article className="achievement-card glass-card reveal">
          <div className="achievement-top">
            <Award size={19} />
            <span className="card-kicker">ACADEMIC RECOGNITION</span>
          </div>
          {achievements.map(({ title, detail }) => (
            <div className="achievement-item" key={title}>
              <span className="achievement-star" aria-hidden="true">✳</span>
              <div><h3>{title}</h3><p>{detail}</p></div>
            </div>
          ))}
          <span className="achievement-watermark" aria-hidden="true">★</span>
        </article>
      </div>
    </section>
  )
}
