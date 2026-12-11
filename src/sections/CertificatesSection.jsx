import { Suspense, lazy, useCallback, useEffect, useState } from 'react'
import CertificateCard from '../components/CertificateCard'
import SectionHeader from '../components/SectionHeader'

const CertificateViewer = lazy(() => import('../components/CertificateViewer'))

export default function CertificatesSection({ certificates }) {
  const [selectedCertificate, setSelectedCertificate] = useState(null)
  const closeViewer = useCallback(() => setSelectedCertificate(null), [])

  useEffect(() => {
    if (!selectedCertificate) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeViewer()
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [closeViewer, selectedCertificate])

  return (
    <section className="certificates-section section-wrap section-block" id="certificates">
      <SectionHeader
        number="04"
        eyebrow="Certifications"
        title={<>Courses &amp; <span>certifications.</span></>}
        description="Credentials earned through self-paced technical training and academic programs."
      />
      <div className="certificates-grid">
        {certificates.map((certificate, index) => (
          <CertificateCard
            certificate={certificate}
            count={certificates.length}
            index={index}
            key={certificate.pdfPath}
            onOpen={setSelectedCertificate}
          />
        ))}
      </div>
      {selectedCertificate && (
        <Suspense
          fallback={(
            <div className="certificate-viewer-backdrop" role="presentation">
              <p className="certificate-viewer-loading" role="status">
                Loading certificate viewer...
              </p>
            </div>
          )}
        >
          <CertificateViewer certificate={selectedCertificate} onClose={closeViewer} />
        </Suspense>
      )}
    </section>
  )
}
