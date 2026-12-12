import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'

const getScreenshotNumber = (src) => {
  const filename = src.split('/').pop() ?? ''
  const match = filename.match(/^(\d+)(?=\.)/)
  if (match) return Number(match[1])

  const groupedMatch = filename.match(/^(user|admin)(\d+)(?=\.)/i)
  if (groupedMatch) {
    const groupNumber = groupedMatch[1].toLowerCase() === 'user' ? 100 : 200
    return groupNumber + Number(groupedMatch[2])
  }

  return Number.MAX_SAFE_INTEGER
}

const formatNumber = (number) => String(number).padStart(2, '0')

export default function ProjectScreenshotGallery({
  onLightboxOpenChange,
  projectName,
  screenshots,
}) {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)
  const lightboxRef = useRef(null)
  const lightboxCloseButtonRef = useRef(null)
  const previewButtonRef = useRef(null)
  const thumbnailRefs = useRef([])

  const orderedScreenshots = useMemo(
    () => [...screenshots].sort((first, second) => (
      getScreenshotNumber(first) - getScreenshotNumber(second)
      || first.localeCompare(second)
    )),
    [screenshots],
  )
  const screenshotCount = orderedScreenshots.length
  const selectedScreenshot = orderedScreenshots[selectedIndex]
  const currentNumber = formatNumber(selectedIndex + 1)
  const totalNumber = formatNumber(screenshotCount)
  const showPrevious = useCallback(() => {
    setSelectedIndex((current) => (current - 1 + screenshotCount) % screenshotCount)
  }, [screenshotCount])
  const showNext = useCallback(() => {
    setSelectedIndex((current) => (current + 1) % screenshotCount)
  }, [screenshotCount])
  const closeLightbox = useCallback(() => {
    onLightboxOpenChange(false)
    setIsLightboxOpen(false)
  }, [onLightboxOpenChange])

  useEffect(() => {
    const activeThumbnail = thumbnailRefs.current[selectedIndex]
    if (!activeThumbnail) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    activeThumbnail.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'nearest',
      inline: 'center',
    })
  }, [selectedIndex])

  useEffect(() => {
    if (!isLightboxOpen) return undefined

    const previousOverflow = document.body.style.overflow
    const previewButton = previewButtonRef.current
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeLightbox()
        return
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        showPrevious()
        return
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault()
        showNext()
        return
      }

      if (event.key !== 'Tab') return

      const focusableElements = lightboxRef.current?.querySelectorAll('button:not([disabled])') ?? []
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

    document.addEventListener('keydown', handleKeyDown)
    lightboxCloseButtonRef.current?.focus()

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      if (previewButton?.isConnected) previewButton.focus()
    }
  }, [closeLightbox, isLightboxOpen, showNext, showPrevious])

  if (!selectedScreenshot) return null

  const openLightbox = () => {
    onLightboxOpenChange(true)
    setIsLightboxOpen(true)
  }

  const lightbox = isLightboxOpen && createPortal(
    <div
      className="project-gallery-lightbox"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) closeLightbox()
      }}
    >
      <section
        className="project-gallery-lightbox-dialog"
        role="dialog"
        aria-modal="true"
        aria-label={`${projectName} screenshot ${currentNumber} of ${totalNumber}`}
        ref={lightboxRef}
      >
        <div className="project-gallery-lightbox-header">
          <span className="project-gallery-count" aria-live="polite">
            {currentNumber} / {totalNumber}
          </span>
          <button
            type="button"
            className="project-gallery-nav-button"
            onClick={closeLightbox}
            aria-label="Close image viewer"
            ref={lightboxCloseButtonRef}
          >
            <X size={19} />
          </button>
        </div>
        <div className="project-gallery-lightbox-body">
          <button
            type="button"
            className="project-gallery-nav-button lightbox-navigation"
            onClick={showPrevious}
            aria-label="Previous screenshot"
            disabled={screenshotCount < 2}
          >
            <ChevronLeft size={22} />
          </button>
          <img
            key={selectedScreenshot}
            className="project-gallery-lightbox-image"
            src={selectedScreenshot}
            alt={`${projectName} screenshot ${currentNumber} of ${totalNumber}`}
          />
          <button
            type="button"
            className="project-gallery-nav-button lightbox-navigation"
            onClick={showNext}
            aria-label="Next screenshot"
            disabled={screenshotCount < 2}
          >
            <ChevronRight size={22} />
          </button>
        </div>
      </section>
    </div>,
    document.body,
  )

  return (
    <section
      className="project-screenshot-gallery"
      aria-labelledby="project-screenshot-gallery-title"
    >
      <h3 id="project-screenshot-gallery-title" className="project-screenshot-gallery-title">
        Application Screenshots
      </h3>
      <div className="project-gallery-stage">
        <button
          type="button"
          className="project-gallery-preview"
          onClick={openLightbox}
          aria-label={`View ${projectName} screenshot ${currentNumber} at full size`}
          ref={previewButtonRef}
        >
          <img
            key={selectedScreenshot}
            src={selectedScreenshot}
            alt={`${projectName} screenshot ${currentNumber} of ${totalNumber}`}
          />
          <span className="project-gallery-expand" aria-hidden="true">
            <Maximize2 size={16} />
          </span>
        </button>
      </div>
      <div className="project-gallery-controls">
        <button
          type="button"
          className="project-gallery-nav-button"
          onClick={showPrevious}
          aria-label="Previous screenshot"
          disabled={screenshotCount < 2}
        >
          <ChevronLeft size={19} />
        </button>
        <span className="project-gallery-count" aria-live="polite" aria-atomic="true">
          {currentNumber} / {totalNumber}
        </span>
        <button
          type="button"
          className="project-gallery-nav-button"
          onClick={showNext}
          aria-label="Next screenshot"
          disabled={screenshotCount < 2}
        >
          <ChevronRight size={19} />
        </button>
      </div>
      <div className="project-gallery-thumbnails" role="group" aria-label="Choose a screenshot">
        {orderedScreenshots.map((screenshot, index) => (
          <button
            key={screenshot}
            type="button"
            className={`project-gallery-thumbnail${selectedIndex === index ? ' is-active' : ''}`}
            onClick={() => setSelectedIndex(index)}
            aria-label={`Show screenshot ${formatNumber(index + 1)} of ${totalNumber}`}
            aria-pressed={selectedIndex === index}
            ref={(element) => { thumbnailRefs.current[index] = element }}
          >
            <img src={screenshot} alt="" loading="lazy" decoding="async" />
          </button>
        ))}
      </div>
      {lightbox}
    </section>
  )
}
