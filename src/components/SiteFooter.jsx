import { ArrowUp } from 'lucide-react'
import Brand from './Brand'

export default function SiteFooter({ name }) {
  return (
    <footer className="site-footer section-wrap">
      <Brand />
      <p>Designed with curiosity <span>✳</span> Built with care</p>
      <div className="footer-right">
        <span>© {new Date().getFullYear()} {name}</span>
        <a href="#home" aria-label="Back to top">Back to top <ArrowUp size={14} /></a>
      </div>
    </footer>
  )
}
