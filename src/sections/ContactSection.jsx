import { useState } from 'react'
import { Check, Copy, Mail } from 'lucide-react'
import ArrowUpRightIcon from '../components/ArrowUpRightIcon'
import SectionHeader from '../components/SectionHeader'

export default function ContactSection({ profile }) {
  const [copyState, setCopyState] = useState('idle')

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopyState('copied')
      window.setTimeout(() => setCopyState('idle'), 2000)
    } catch {
      setCopyState('error')
      window.setTimeout(() => setCopyState('idle'), 2500)
    }
  }

  return (
    <>
      <section className="contact-section section-wrap section-block" id="contact">
        <div className="contact-card reveal">
          <div className="contact-glow" />
          <div className="contact-content">
            <SectionHeader
              description={profile.contactIntroduction}
              eyebrow="Get in touch"
              number="05"
              title={<>Let&apos;s make<br /><span>something matter.</span></>}
              variant="contact"
            />
            <div className="contact-actions">
              <a
                className="button button-primary"
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${encodeURIComponent('Internship opportunity')}`}
                target="_blank"
                rel="noreferrer"
              >
                Start a conversation <ArrowUpRightIcon />
              </a>
              <button className="button button-outline" type="button" onClick={copyEmail}>
                {copyState === 'copied' ? <Check size={16} /> : <Copy size={15} />}
                {copyState === 'copied' ? 'Email copied' : copyState === 'error' ? 'Could not copy' : 'Copy email'}
              </button>
            </div>
          </div>
          <aside className="contact-info-panel" aria-label="Contact details and social links">
            <div className="contact-info-heading">
              <span className="card-kicker">QUICK INFO</span>
              <span>Let&apos;s connect</span>
            </div>
            <div className="contact-info-item">
              <span className="contact-info-icon" aria-hidden="true">
                <svg className="contact-github-icon">
                  <use href="/icons.svg#github-icon" />
                </svg>
              </span>
              <div>
                <span className="contact-info-label">GITHUB</span>
                <a href={profile.github} target="_blank" rel="noreferrer">
                  ItzmeFurina <ArrowUpRightIcon />
                </a>
              </div>
            </div>
            <div className="contact-info-item">
              <span className="contact-info-icon contact-linkedin-icon" aria-hidden="true">in</span>
              <div>
                <span className="contact-info-label">LINKEDIN</span>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn profile <ArrowUpRightIcon />
                </a>
              </div>
            </div>
            <div className="contact-info-item">
              <span className="contact-info-icon contact-facebook-icon" aria-hidden="true">f</span>
              <div>
                <span className="contact-info-label">FACEBOOK</span>
                <a href={profile.facebook} target="_blank" rel="noreferrer">
                  Facebook profile <ArrowUpRightIcon />
                </a>
              </div>
            </div>
            <div className="contact-info-item">
              <span className="contact-info-icon" aria-hidden="true"><Mail size={17} /></span>
              <div>
                <span className="contact-info-label">EMAIL</span>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
