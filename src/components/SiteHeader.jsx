import { Menu, Moon, Sun, X } from 'lucide-react'
import ArrowUpRightIcon from './ArrowUpRightIcon'
import Brand from './Brand'

export default function SiteHeader({
  menuOpen,
  navigation,
  onMenuClose,
  onMenuToggle,
  onThemeToggle,
  theme,
}) {
  return (
    <header className="site-header">
      <Brand />
      <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
        {navigation.map(({ label, href }) => (
          <a key={href} href={href} onClick={onMenuClose}>{label}</a>
        ))}
        <a className="nav-cta" href="#contact" onClick={onMenuClose}>
          Let&apos;s talk <ArrowUpRightIcon />
        </a>
      </nav>
      <div className="header-actions">
        <button
          className="theme-toggle icon-button"
          type="button"
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          onClick={onThemeToggle}
        >
          {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
        </button>
        <button
          className="menu-toggle icon-button"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={onMenuToggle}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  )
}
