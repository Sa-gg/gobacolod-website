import { useEffect, useRef, useState } from 'react'
import { navItems, site } from '../data/site'
import { gsap, ScrollTrigger, useGSAP } from '../motion/gsap'
import { MOTION_OK } from '../motion/queries'
import { useLenisInstance } from '../motion/SmoothScroll'
import { ArrowUpRight, CloseIcon, MenuIcon } from './Icons'
import { Logo } from './Logo'
import './Header.css'

const navLinks = navItems.map((item) => ({
  ...item,
  label: item.href === '#approach' ? 'How we work' : item.label,
}))

const SECTION_IDS = ['home', 'services', 'industries', 'work', 'approach', 'about', 'contact'] as const
type SectionId = (typeof SECTION_IDS)[number]

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [condensed, setCondensed] = useState(false)
  const [darkHeader, setDarkHeader] = useState(false)
  const [activeSection, setActiveSection] = useState<SectionId>('home')
  const menuRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const headerRef = useRef<HTMLElement>(null)
  const hiddenRef = useRef(false)
  const menuOpenRef = useRef(false)
  const lenisRef = useLenisInstance()

  useEffect(() => {
    menuOpenRef.current = menuOpen
  }, [menuOpen])

  // Colour + wayfinding state driven by one rAF-throttled passive scroll
  // listener instead of seven ScrollTriggers: it works under reduced motion
  // and keeps GSAP out of the startup path.
  // - Active section: the last section whose top crossed the 35% line wins;
  //   scrolling into the footer after Contact keeps Contact current.
  // - Dark header: the bar turns ink while the 40px line sits inside the navy
  //   #approach section or the ink footer.
  useEffect(() => {
    const sections = SECTION_IDS.map((id) => ({
      id,
      element: document.getElementById(id),
    })).filter(
      (entry): entry is { id: SectionId; element: HTMLElement } => entry.element !== null,
    )
    const approach = document.getElementById('approach')
    const footer = document.querySelector<HTMLElement>('.site-footer')
    if (sections.length === 0) return

    let frame = 0
    let dark = false
    // Document-space positions are cached on layout changes (resize, load,
    // font swap, main height changes) so scrolling only reads window.scrollY —
    // no per-frame getBoundingClientRect on nine elements.
    let sectionTops: Array<{ id: SectionId; top: number }> = []
    let bands: Array<{ top: number; bottom: number }> = []
    const mainEl = document.querySelector('main')
    const measure = () => {
      const scroll = window.scrollY
      sectionTops = sections.map(({ id, element }) => ({
        id,
        top: element.getBoundingClientRect().top + scroll,
      }))
      bands = [approach, footer]
        .filter((element): element is HTMLElement => element !== null)
        .map((element) => {
          const rect = element.getBoundingClientRect()
          return { top: rect.top + scroll, bottom: rect.bottom + scroll }
        })
    }
    const update = () => {
      frame = 0
      const scroll = window.scrollY
      const line = scroll + window.innerHeight * 0.35
      let current: SectionId = 'home'
      sectionTops.forEach(({ id, top }) => {
        if (top <= line) current = id
      })
      setActiveSection((prev) => (prev === current ? prev : current))

      const bandLine = scroll + 40
      const nextDark = bands.some((band) => band.top <= bandLine && band.bottom > bandLine)
      if (nextDark !== dark) {
        dark = nextDark
        setDarkHeader(nextDark)
      }
    }
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    const remeasure = () => {
      measure()
      schedule()
    }

    // Cover restored scroll positions, deep links and late layout changes.
    remeasure()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', remeasure)
    window.addEventListener('load', remeasure)
    document.fonts?.ready.then(remeasure).catch(() => undefined)
    const observer = new ResizeObserver(remeasure)
    if (mainEl) observer.observe(mainEl)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', remeasure)
      window.removeEventListener('load', remeasure)
      observer.disconnect()
    }
  }, [])

  const closeMenu = (restoreFocus = false) => {
    setMenuOpen(false)
    if (restoreFocus) {
      window.requestAnimationFrame(() => toggleRef.current?.focus())
    }
  }

  // Dialog behaviour: focus trap, Escape, focus return, breakpoint close,
  // Lenis pause and the body scroll-lock fallback when Lenis is not active.
  useEffect(() => {
    if (!menuOpen) return

    const menu = menuRef.current
    const header = headerRef.current
    const lenis = lenisRef?.current ?? null
    const previousOverflow = document.body.style.overflow

    // The menu sheet is a sibling of the header, so the header can simply
    // return to rest while the sheet is open.
    if (header) {
      hiddenRef.current = false
      gsap.killTweensOf(header)
      gsap.set(header, { clearProps: 'transform' })
    }

    if (lenis) {
      lenis.stop()
    } else {
      document.body.style.overflow = 'hidden'
    }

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

      if (
        event.shiftKey &&
        (document.activeElement === first || !menu.contains(document.activeElement))
      ) {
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
      if (lenis) {
        lenis.start()
      } else {
        document.body.style.overflow = previousOverflow
      }
      document.removeEventListener('keydown', handleKeyDown)
      desktopQuery.removeEventListener('change', handleBreakpoint)
    }
  }, [menuOpen, lenisRef])

  // Mobile menu sheet: clip-path wipe + masked link rise. No CSS pre-hide;
  // the sheet only mounts on open and this layout effect arms the start state
  // before paint, inside the no-preference branch only.
  useGSAP(
    () => {
      if (!menuOpen) return
      const menu = menuRef.current
      if (!menu) return

      const mm = gsap.matchMedia()

      mm.add(MOTION_OK, () => {
        const links = menu.querySelectorAll<HTMLElement>('.mobile-menu__link')

        gsap
          .timeline({
            onComplete: () => {
              gsap.set(menu, { clearProps: 'clipPath' })
            },
          })
          .fromTo(
            menu,
            { clipPath: 'inset(0% 0% 100% 0%)' },
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.45, ease: 'expo.out' },
          )
          .fromTo(
            links,
            { yPercent: 110 },
            { yPercent: 0, duration: 0.55, ease: 'expo.out', stagger: 0.045 },
            0.1,
          )
      })

      return () => mm.revert()
    },
    { scope: menuRef, dependencies: [menuOpen], revertOnUpdate: true },
  )

  // Header scroll behaviour (no-preference only): condense past 64px, hide on
  // scroll down past 160px, reveal on scroll up, at the top or when focused.
  // Reduced motion never enters this branch, so the header simply stays put.
  useGSAP(
    () => {
      const header = headerRef.current
      if (!header) return

      const mm = gsap.matchMedia()

      mm.add(MOTION_OK, () => {
        let wasCondensed = false
        // Input modality: pointer clicks must not pin the header open through
        // :focus-within, while keyboard focus still reveals and holds it.
        let keyboardIntent = false

        const syncCondensed = (next: boolean) => {
          if (wasCondensed === next) return
          wasCondensed = next
          setCondensed(next)
        }

        const showHeader = () => {
          if (!hiddenRef.current) return
          hiddenRef.current = false
          gsap.to(header, {
            yPercent: 0,
            duration: 0.45,
            ease: 'expo.out',
            overwrite: true,
            onComplete: () => {
              if (!hiddenRef.current) gsap.set(header, { clearProps: 'transform' })
            },
          })
        }

        // Synchronous reveal for the capture-Tab handler: clearing the
        // transform before the browser moves focus keeps it from scrolling
        // the page to bring the offscreen header link into view.
        const showHeaderImmediately = () => {
          if (!hiddenRef.current) return
          hiddenRef.current = false
          gsap.killTweensOf(header)
          gsap.set(header, { clearProps: 'transform' })
        }

        const hideHeader = () => {
          if (hiddenRef.current) return
          hiddenRef.current = true
          gsap.to(header, {
            yPercent: -110,
            duration: 0.3,
            ease: 'power2.in',
            overwrite: true,
          })
        }

        const headerHasKeyboardFocus = () =>
          keyboardIntent && header.contains(document.activeElement)

        const handlePointerDown = () => {
          keyboardIntent = false
        }

        const handleDocumentKeyDown = (event: KeyboardEvent) => {
          if (
            event.key === 'Meta' ||
            event.key === 'Control' ||
            event.key === 'Alt' ||
            event.key === 'Shift'
          ) {
            return
          }
          keyboardIntent = true
          if (event.key === 'Tab' && hiddenRef.current) {
            showHeaderImmediately()
          }
        }

        // Focus entering the header always reveals it (programmatic focus too).
        const handleFocusIn = () => showHeader()

        document.addEventListener('pointerdown', handlePointerDown, true)
        document.addEventListener('keydown', handleDocumentKeyDown, true)
        header.addEventListener('focusin', handleFocusIn)

        const trigger = ScrollTrigger.create({
          start: 0,
          end: 'max',
          onRefresh: (self) => {
            const y = self.scroll()
            syncCondensed(y > 64)
            if (y < 16) showHeader()
          },
          onUpdate: (self) => {
            const y = self.scroll()
            syncCondensed(y > 64)

            if (y < 16 || menuOpenRef.current || headerHasKeyboardFocus()) {
              showHeader()
              return
            }

            if (self.direction === 1 && y > 160) {
              hideHeader()
            } else if (self.direction === -1) {
              showHeader()
            }
          },
        })

        return () => {
          document.removeEventListener('pointerdown', handlePointerDown, true)
          document.removeEventListener('keydown', handleDocumentKeyDown, true)
          header.removeEventListener('focusin', handleFocusIn)
          trigger.kill()
          gsap.killTweensOf(header)
          hiddenRef.current = false
          gsap.set(header, { clearProps: 'transform' })
          wasCondensed = false
          setCondensed(false)
        }
      })

      return () => mm.revert()
    },
    { scope: headerRef },
  )

  const headerClassName = [
    'site-header',
    condensed ? 'is-condensed' : '',
    darkHeader ? 'site-header--ink' : '',
  ]
    .filter(Boolean)
    .join(' ')

  const currentHref = `#${activeSection}`

  return (
    <>
      <header ref={headerRef} className={headerClassName}>
        <div className="container site-header__inner">
          <Logo tone={darkHeader ? 'light' : 'default'} />

          <nav className="site-nav" aria-label="Primary">
            <ul className="site-nav__list">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <a
                    className="site-nav__link"
                    href={item.href}
                    aria-current={currentHref === item.href ? 'location' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-header__actions">
            <a
              className="button button--ink button--compact site-header__cta"
              href="#contact"
              aria-current={currentHref === '#contact' ? 'location' : undefined}
            >
              Discuss a project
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
      </header>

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
                {navLinks.map((item) => (
                  <li key={item.href}>
                    <a
                      className="mobile-menu__link"
                      href={item.href}
                      aria-current={currentHref === item.href ? 'location' : undefined}
                      onClick={() => setMenuOpen(false)}
                    >
                      <span className="mobile-menu__link-text">{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mobile-menu__foot">
              <a
                className="button button--primary button--block"
                href="#contact"
                aria-current={currentHref === '#contact' ? 'location' : undefined}
                onClick={() => setMenuOpen(false)}
              >
                Discuss a project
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
    </>
  )
}
