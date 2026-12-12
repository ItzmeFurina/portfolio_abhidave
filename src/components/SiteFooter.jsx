import { ArrowUp } from 'lucide-react'

export default function SiteFooter({ name }) {
  return (
    <footer className="site-footer section-wrap">
      <p className="footer-tagline">
        Designed with curiosity <span aria-hidden="true">✳</span> Built with care
      </p>
      <span className="footer-copyright">© {new Date().getFullYear()} {name}</span>
      <a className="footer-top-link" href="#home" aria-label="Back to top">
        Back to top <ArrowUp size={14} />
      </a>
    </footer>
  )
}
