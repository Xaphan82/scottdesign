import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { anchors, nav, site } from '../content/site'
import { ResumeLink } from './ResumeLink'
import './SiteHeader.css'

/** Matches the breakpoint in the CSS: below this width the hamburger menu is used. */
const DESKTOP_QUERY = '(min-width: 768px)'

/**
 * Sticky site header.
 * Desktop: name on the left, links on the right.
 * Mobile: name and a hamburger button that opens the same links as a full-width menu.
 */
export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)

  const closeMenu = () => setMenuOpen(false)

  // While the menu is open: Esc closes it and puts focus back on the button,
  // tabbing out of it (past the last link) closes it, and widening the window
  // to desktop size closes it too.
  useEffect(() => {
    if (!menuOpen) return

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButton.current?.focus()
      }
    }
    function onFocusIn(event: FocusEvent) {
      if (!header.current?.contains(event.target as Node)) setMenuOpen(false)
    }
    const desktop = window.matchMedia(DESKTOP_QUERY)
    function onBreakpointChange() {
      if (desktop.matches) setMenuOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('focusin', onFocusIn)
    desktop.addEventListener('change', onBreakpointChange)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('focusin', onFocusIn)
      desktop.removeEventListener('change', onBreakpointChange)
    }
  }, [menuOpen])

  return (
    <>
      <header ref={header} className="site-header">
        <div className="site-header__bar">
          <Link to="/" className="site-header__name tap-area" onClick={closeMenu}>
            {site.name}
          </Link>

          {/* Desktop links (hidden on phones by CSS). */}
          <nav aria-label="Main" className="site-header__nav">
            <Link to={`/#${anchors.selectedWork}`}>{nav.work}</Link>
            <Link to={`/#${anchors.about}`}>{nav.about}</Link>
            <ResumeLink />
            {/* Hash only: scrolls to the footer of whichever page you're on. */}
            <Link to={`#${anchors.contact}`} className="site-header__cta">
              {nav.getInTouch}
            </Link>
          </nav>

          {/* Mobile menu button (hidden on desktop by CSS). */}
          <button
            ref={menuButton}
            type="button"
            className="site-header__menu-button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg aria-hidden="true" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
              <path d={menuOpen ? 'M5 5l14 14M19 5L5 19' : 'M3 6.5h18M3 12h18M3 17.5h18'} />
            </svg>
          </button>
        </div>

        {menuOpen && (
          <nav id="mobile-menu" aria-label="Main" className="mobile-menu">
            <Link to={`/#${anchors.selectedWork}`} className="mobile-menu__link" onClick={closeMenu}>
              {nav.work}
            </Link>
            <Link to={`/#${anchors.about}`} className="mobile-menu__link" onClick={closeMenu}>
              {nav.about}
            </Link>
            <ResumeLink className="mobile-menu__link" onClick={closeMenu} />
            <Link to={`#${anchors.contact}`} className="mobile-menu__link site-header__cta" onClick={closeMenu}>
              {nav.getInTouch}
            </Link>
          </nav>
        )}
      </header>

      {/* Dims the page behind the open menu; tapping it closes the menu. */}
      {menuOpen && <div className="mobile-menu__scrim" aria-hidden="true" onClick={closeMenu} />}
    </>
  )
}
