import { ArrowDownRight, ArrowRight, ExternalLink, GitBranch, Mail } from 'lucide-react'
import HeroProfileCards from './HeroProfileCards'

export default function HeroSection({ profile }) {
  return (
    <section className="hero-section section-wrap" id="home">
      <div className="hero-copy">
        <div className="hero-profile-intro reveal reveal-delay-1">
          <img
            className="hero-profile-photo"
            src="/profile.jpg"
            alt={`Portrait of ${profile.name}`}
          />
          <div className="hero-profile-summary">
            <h1 className="hero-profile-name">{profile.name}</h1>
            <p className="hero-profile-role">BSIT Student</p>
            <p className="hero-profile-location">{profile.location}</p>
          </div>
        </div>
        <p className="hero-intro reveal reveal-delay-2">{profile.heroIntroduction}</p>
        <div className="hero-actions reveal reveal-delay-3">
          <a className="button button-primary" href="#projects">
            Explore my work <ArrowDownRight size={17} />
          </a>
          <a className="button button-quiet" href="#contact">
            Get in touch <ArrowRight size={16} />
          </a>
        </div>
        <div className="hero-social reveal reveal-delay-4">
          <a href={profile.github} target="_blank" rel="noreferrer">
            <GitBranch size={16} /> GitHub <ExternalLink size={12} />
          </a>
          <span className="social-divider" />
          <a href={`mailto:${profile.email}`}><Mail size={16} /> Email</a>
        </div>
      </div>
      <HeroProfileCards name={profile.shortName} />
    </section>
  )
}
