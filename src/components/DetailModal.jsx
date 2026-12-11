import { useCallback, useEffect, useRef, useState } from 'react'
import { ExternalLink, GitBranch, X } from 'lucide-react'
import ProjectScreenshotGallery from './ProjectScreenshotGallery'

export default function DetailModal({ github, item, onClose }) {
  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)
  const isClosingRef = useRef(false)
  const lightboxOpenRef = useRef(false)
  const [isClosing, setIsClosing] = useState(false)

  const beginClose = useCallback(() => {
    if (isClosingRef.current) return
    isClosingRef.current = true
    setIsClosing(true)
  }, [])

  const handleLightboxOpenChange = useCallback((isOpen) => {
    lightboxOpenRef.current = isOpen
  }, [])

  useEffect(() => {
    const previousFocus = document.activeElement
    const getFocusableElements = () => (
      dialogRef.current?.querySelectorAll('button:not([disabled]), a[href], iframe') ?? []
    )
    const handleKeyDown = (event) => {
      if (lightboxOpenRef.current) return

      if (event.key === 'Escape') {
        beginClose()
        return
      }

      if (event.key !== 'Tab') return

      const focusableElements = getFocusableElements()
      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault()
        lastElement?.focus()
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault()
        firstElement?.focus()
      }
    }

    closeButtonRef.current?.focus()
    document.addEventListener('keydown', handleKeyDown)
    document.body.classList.add('modal-open')
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.classList.remove('modal-open')
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) previousFocus.focus()
    }
  }, [beginClose])

  return (
    <div className={`modal-backdrop${isClosing ? ' is-closing' : ''}`} role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) beginClose()
    }}>
      <section
        className={`detail-modal${item.screenshots?.length ? ' has-screenshot-gallery' : ''}${isClosing ? ' is-closing' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        ref={dialogRef}
        onAnimationEnd={(event) => {
          if (isClosing && event.target === event.currentTarget && event.animationName === 'modal-out') {
            onClose()
          }
        }}
      >
        <button
          type="button"
          className="modal-close icon-button"
          onClick={beginClose}
          aria-label="Close dialog"
          ref={closeButtonRef}
        >
          <X size={19} />
        </button>
        <>
          <span className="eyebrow"><span>PROJECT</span> {item.note}</span>
          <h2 id="modal-title">{item.name}</h2>
          <p className="modal-category">{item.category}</p>
          <p>{item.description}</p>
          {item.promotionalVideo && (
            <section className="project-promotional-video" aria-labelledby="project-promotional-video-title">
              <h3 id="project-promotional-video-title">Promotional Video</h3>
              <div className="project-promotional-video-frame">
                <video
                  controls
                  preload="metadata"
                  playsInline
                  aria-label={`${item.name} promotional video`}
                >
                  <source src={item.promotionalVideo} type="video/mp4" />
                  Your browser does not support video playback.
                </video>
              </div>
            </section>
          )}
          {item.screenshots?.length > 0 && (
            <ProjectScreenshotGallery
              onLightboxOpenChange={handleLightboxOpenChange}
              projectName={item.name}
              screenshots={item.screenshots}
            />
          )}
          <div className="modal-stack">
            {item.technologies.map((technology) => <span key={technology}>{technology}</span>)}
          </div>
          <div className="modal-project-note">
            <GitBranch size={17} />
            {item.repositoryUrl ? (
              <a href={item.repositoryUrl} target="_blank" rel="noreferrer">
                View project repository <ExternalLink size={13} />
              </a>
            ) : (
              <>
                <span>Project repository link not provided.</span>
                <a href={github} target="_blank" rel="noreferrer">
                  Visit GitHub profile <ExternalLink size={13} />
                </a>
              </>
            )}
          </div>
        </>
      </section>
    </div>
  )
}
