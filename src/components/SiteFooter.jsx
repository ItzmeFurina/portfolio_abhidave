import { ArrowUp } from 'lucide-react'

export default function SiteFooter({ name }) {
  return (
    <footer className="site-footer section-wrap">
      <span className="footer-copyright">© {new Date().getFullYear()} {name}</span>
      <a className="footer-top-link" href="#home" aria-label="Back to top">
        Back to top <ArrowUp size={14} />
      </a>
    </footer>
  )
}
