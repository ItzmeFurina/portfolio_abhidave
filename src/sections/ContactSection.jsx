import { useState } from 'react'
import { Check, Copy, GitBranch } from 'lucide-react'
import ArrowUpRightIcon from '../components/ArrowUpRightIcon'
import ContactForm from '../components/ContactForm'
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
                href={`mailto:${profile.email}?subject=${encodeURIComponent('Internship opportunity')}`}
              >
                Start a conversation <ArrowUpRightIcon />
              </a>
              <button className="button button-outline" type="button" onClick={copyEmail}>
                {copyState === 'copied' ? <Check size={16} /> : <Copy size={15} />}
                {copyState === 'copied' ? 'Email copied' : copyState === 'error' ? 'Could not copy' : 'Copy email'}
              </button>
            </div>
            <a className="contact-email" href={`mailto:${profile.email}`}>
              {profile.email} <ArrowUpRightIcon />
            </a>
          </div>
          <ContactForm email={profile.email} recipientName={profile.shortName} />
        </div>
      </section>
      <section className="contact-details section-wrap" aria-label="Contact links">
        <div>
          <span className="details-label">SAY HELLO</span>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </div>
        <div>
          <span className="details-label">FIND ME ON</span>
          <a href={profile.github} target="_blank" rel="noreferrer">
            <GitBranch size={15} /> GitHub <ArrowUpRightIcon />
          </a>
        </div>
        <div>
          <span className="details-label">BASED IN</span>
          <span>{profile.location}</span>
        </div>
      </section>
    </>
  )
}
