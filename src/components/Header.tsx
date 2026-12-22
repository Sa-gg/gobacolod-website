import { useEffect, useRef, useState } from 'react'
import { navItems, site } from '../data/site'
import { ArrowUpRight, CloseIcon, MenuIcon } from './Icons'
import { Logo } from './Logo'
import './Header.css'

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)

  const closeMenu = (restoreFocus = false) => {
    setMenuOpen(false)
    if (restoreFocus) {
      window.requestAnimationFrame(() => toggleRef.current?.focus())
    }
  }

  useEffect(() => {
    if (!menuOpen) return

    const menu = menuRef.current
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setMenuOpen(false)
        window.requestAnimationFrame(() => toggleRef.current?.focus())
        return
      }

      if (event.key !== 'Tab' || !menu) return

      const focusable = Array.from(
        menu.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      ).filter((element) => element.getClientRects().length > 0)

      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && (document.activeElement === first || !menu.contains(document.activeElement))) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    const desktopQuery = window.matchMedia('(min-width: 921px)')
    const handleBreakpoint = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false)
    }

    document.addEventListener('keydown', handleKeyDown)
    desktopQuery.addEventListener('change', handleBreakpoint)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
      desktopQuery.removeEventListener('change', handleBreakpoint)
    }
  }, [menuOpen])

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Logo />

        <nav className="site-nav" aria-label="Primary">
          <ul className="site-nav__list">
            {navItems.map((item) => (
              <li key={item.href}>
                <a className="site-nav__link" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__actions">
          <a className="button button--ink button--compact site-header__cta" href="#contact">
            Start a project
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(true)}
          >
            <MenuIcon />
            <span>Menu</span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          ref={menuRef}
          id="mobile-menu"
          className="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
        >
          <div className="container mobile-menu__inner">
            <div className="mobile-menu__top">
              <Logo onClick={() => setMenuOpen(false)} />
              <button
                ref={closeButtonRef}
                type="button"
                className="menu-toggle menu-toggle--close"
                onClick={() => closeMenu(true)}
              >
                <span>Close</span>
                <CloseIcon />
              </button>
            </div>

            <nav className="mobile-menu__nav" aria-label="Mobile primary">
              <ul>
                {navItems.map((item) => (
                  <li key={item.href}>
                    <a
                      className="mobile-menu__link"
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mobile-menu__foot">
              <a
                className="button button--primary button--block"
                href="#contact"
                onClick={() => setMenuOpen(false)}
              >
                Start a project
                <ArrowUpRight />
              </a>
              <div className="mobile-menu__meta mono-label">
                <span>Bacolod, Philippines</span>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
