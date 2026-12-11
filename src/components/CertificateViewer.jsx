import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Minus,
  Plus,
  X,
} from 'lucide-react'
import { Document, Page, pdfjs } from 'react-pdf'
import 'react-pdf/dist/Page/AnnotationLayer.css'
import 'react-pdf/dist/Page/TextLayer.css'

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString()

const MIN_ZOOM = 0.6
const MAX_ZOOM = 2.4
const ZOOM_STEP = 1.2

export default function CertificateViewer({ certificate, onClose }) {
  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)
  const viewerAreaRef = useRef(null)
  const previousFocusRef = useRef(null)
  const isClosingRef = useRef(false)
  const [pageNumber, setPageNumber] = useState(1)
  const [pageCount, setPageCount] = useState(0)
  const [pageSize, setPageSize] = useState(null)
  const [fitMode, setFitMode] = useState('screen')
  const [zoom, setZoom] = useState(1)
  const [viewerSize, setViewerSize] = useState({ width: 0, height: 0 })
  const [errorMessage, setErrorMessage] = useState('')
  const [isClosing, setIsClosing] = useState(false)

  const beginClose = useCallback(() => {
    if (isClosingRef.current) return
    isClosingRef.current = true
    setIsClosing(true)
  }, [])

  const handleError = useCallback((error) => {
    setErrorMessage(
      error instanceof Error ? error.message : 'The certificate PDF could not be displayed.',
    )
  }, [])

  const handleDocumentLoad = useCallback(({ numPages }) => {
    setPageCount(numPages)
    setPageNumber(1)
    setPageSize(null)
    setErrorMessage('')
  }, [])

  const handlePageLoad = useCallback((page) => {
    const { width, height } = page.getViewport({ scale: 1 })
    setPageSize((currentSize) => (
      currentSize?.width === width && currentSize?.height === height
        ? currentSize
        : { width, height }
    ))
  }, [])

  useEffect(() => {
    previousFocusRef.current = document.activeElement
    closeButtonRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        beginClose()
        return
      }

      if (isClosingRef.current) return

      if (event.key === 'ArrowLeft') {
        setPageNumber((currentPage) => Math.max(1, currentPage - 1))
      } else if (event.key === 'ArrowRight') {
        setPageNumber((currentPage) => Math.min(pageCount, currentPage + 1))
      } else if (event.key === 'Tab') {
        const focusableElements = dialogRef.current?.querySelectorAll(
          'button:not([disabled]), a[href]',
        )
        const firstElement = focusableElements?.[0]
        const lastElement = focusableElements?.[focusableElements.length - 1]

        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault()
          lastElement?.focus()
        } else if (!event.shiftKey && document.activeElement === lastElement) {
          event.preventDefault()
          firstElement?.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.classList.add('modal-open')

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.classList.remove('modal-open')
      if (previousFocusRef.current instanceof HTMLElement) {
        previousFocusRef.current.focus()
      }
    }
  }, [beginClose, pageCount])

  useLayoutEffect(() => {
    const viewerArea = viewerAreaRef.current
    if (!viewerArea) return undefined

    const updateSize = () => {
      const width = viewerArea.clientWidth
      const height = viewerArea.clientHeight
      setViewerSize((currentSize) => (
        currentSize.width === width && currentSize.height === height
          ? currentSize
          : { width, height }
      ))
    }

    updateSize()
    const observer = new ResizeObserver(updateSize)
    observer.observe(viewerArea)
    return () => observer.disconnect()
  }, [])

  const maxWidth = Math.max(120, viewerSize.width - 48)
  const maxHeight = Math.max(120, viewerSize.height - 48)
  const pageAspectRatio = pageSize ? pageSize.width / pageSize.height : 1
  const fittedWidth = fitMode === 'width'
    ? maxWidth
    : Math.min(maxWidth, maxHeight * pageAspectRatio)
  const pageWidth = Math.max(1, Math.round(fittedWidth * zoom))
  const renderWidth = maxWidth
  const renderScale = pageWidth / renderWidth
  const pageHeight = pageSize
    ? Math.round((pageSize.height / pageSize.width) * pageWidth)
    : maxHeight
  const filename = decodeURIComponent(certificate.pdfPath.split('/').pop())

  const changePage = (nextPage) => {
    setPageSize(null)
    setPageNumber(nextPage)
  }

  const changeZoom = (factor) => {
    setZoom((currentZoom) => Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, currentZoom * factor)))
  }

  const setFit = (mode) => {
    setFitMode(mode)
    setZoom(1)
  }

  return (
    <div
      className={`certificate-viewer-backdrop${isClosing ? ' is-closing' : ''}`}
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) beginClose()
      }}
    >
      <section
        className={`certificate-viewer${isClosing ? ' is-closing' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="certificate-viewer-title"
        ref={dialogRef}
        onAnimationEnd={(event) => {
          if (isClosing && event.target === event.currentTarget && event.animationName === 'modal-out') {
            onClose()
          }
        }}
      >
        <header className="certificate-viewer-header">
          <div className="certificate-viewer-heading">
            <h2 id="certificate-viewer-title">{certificate.title}</h2>
            <p>
              {certificate.organization}
              {certificate.dateIssued ? ` · ${certificate.dateIssued}` : ''}
            </p>
          </div>
          <button
            type="button"
            className="viewer-icon-button"
            onClick={beginClose}
            aria-label="Close certificate viewer"
            ref={closeButtonRef}
          >
            <X size={20} />
          </button>
        </header>

        <div className="certificate-viewer-toolbar" aria-label="Certificate controls">
          <div className="viewer-control-group" aria-label="Page navigation">
            <button
              type="button"
              className="viewer-icon-button"
              onClick={() => changePage(pageNumber - 1)}
              disabled={pageNumber <= 1}
              aria-label="Previous page"
            >
              <ChevronLeft size={18} />
            </button>
            <span className="viewer-page-count">
              Page {pageNumber} / {pageCount || '—'}
            </span>
            <button
              type="button"
              className="viewer-icon-button"
              onClick={() => changePage(pageNumber + 1)}
              disabled={!pageCount || pageNumber >= pageCount}
              aria-label="Next page"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          <div className="viewer-control-group" aria-label="Zoom controls">
            <button
              type="button"
              className="viewer-icon-button"
              onClick={() => changeZoom(1 / ZOOM_STEP)}
              disabled={zoom <= MIN_ZOOM}
              aria-label="Zoom out"
            >
              <Minus size={17} />
            </button>
            <span className="viewer-zoom-level">{Math.round(zoom * 100)}%</span>
            <button
              type="button"
              className="viewer-icon-button"
              onClick={() => changeZoom(ZOOM_STEP)}
              disabled={zoom >= MAX_ZOOM}
              aria-label="Zoom in"
            >
              <Plus size={17} />
            </button>
          </div>

          <div className="viewer-control-group viewer-fit-controls" aria-label="Fit options">
            <button
              type="button"
              className="viewer-text-button"
              onClick={() => setFit('screen')}
              aria-pressed={fitMode === 'screen'}
            >
              Fit screen
            </button>
            <button
              type="button"
              className="viewer-text-button"
              onClick={() => setFit('width')}
              aria-pressed={fitMode === 'width'}
            >
              Fit width
            </button>
          </div>

          <div className="viewer-control-group viewer-document-actions">
            <a className="viewer-text-button" href={certificate.pdfPath} download={filename}>
              <Download size={15} aria-hidden="true" />
              Download
            </a>
            <a
              className="viewer-text-button"
              href={certificate.pdfPath}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink size={15} aria-hidden="true" />
              Open original
            </a>
          </div>
        </div>

        <div className="certificate-viewer-area" ref={viewerAreaRef}>
          {errorMessage ? (
            <div className="certificate-viewer-error" role="alert">
              <p>Unable to display this certificate.</p>
              <span>{errorMessage}</span>
              <span>Use Download or Open original to access the PDF.</span>
            </div>
          ) : (
            <>
              {!pageSize && (
                <p className="certificate-viewer-status" role="status">
                  Loading certificate...
                </p>
              )}
              <div
                className="certificate-page-frame"
                style={{ width: pageWidth, height: pageHeight }}
              >
                <div
                  className={`certificate-page-render ${pageSize ? '' : 'is-loading'}`}
                  style={{ width: renderWidth, transform: `scale(${renderScale})` }}
                >
                  <Document
                    file={certificate.pdfPath}
                    loading={null}
                    onLoadError={handleError}
                    onLoadSuccess={handleDocumentLoad}
                  >
                    <Page
                      pageNumber={pageNumber}
                      width={renderWidth}
                      onLoadSuccess={handlePageLoad}
                      onRenderError={handleError}
                      renderAnnotationLayer={false}
                    />
                  </Document>
                </div>
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  )
}
