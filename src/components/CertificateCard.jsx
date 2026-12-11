import { Award, ArrowUpRight } from 'lucide-react'

export default function CertificateCard({ certificate, count, index, onOpen }) {
  const accentClasses = ['mint', 'blue', 'purple', 'orange', 'indigo', 'cyan', 'pink']

  return (
    <button
      className={`certificate-card cert-${accentClasses[index % accentClasses.length]} reveal`}
      type="button"
      onClick={() => onOpen(certificate)}
      aria-label={`View ${certificate.title} certificate from ${certificate.organization}`}
    >
      <span className="certificate-top">
        <span className="certificate-seal"><Award size={19} /></span>
        <span className="certificate-number">
          {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
        </span>
      </span>
      <span className="certificate-issuer">{certificate.organization}</span>
      <span className="certificate-name">{certificate.title}</span>
      {certificate.dateIssued && (
        <span className="certificate-date">Issued {certificate.dateIssued}</span>
      )}
      <span className="certificate-description">{certificate.description}</span>
      <span className="certificate-bottom">
        <span>View Certificate</span>
        <ArrowUpRight size={15} aria-hidden="true" />
      </span>
    </button>
  )
}
