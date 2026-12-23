import { navItems, services, site, socialLinks } from '../data/site'
import { ArrowUp, ArrowUpRight } from './Icons'
import { Logo } from './Logo'
import './Footer.css'

const footerNav = [
  ...navItems.map((item) => ({
    ...item,
    label: item.href === '#approach' ? 'How we work' : item.label,
  })),
  { label: 'Contact', href: '#contact' },
]
const currentYear = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="site-footer on-dark">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <Logo tone="light" />
            <p className="site-footer__tagline">Local roots. Digital reach.</p>
            <p className="site-footer__blurb">
              Custom software, business systems, web apps, and school systems for organizations
              in Bacolod and across the Philippines.
            </p>
            <p className="site-footer__coords mono-label">
              Bacolod, Philippines <span aria-hidden="true">·</span> {site.coordinates.lat},{' '}
              {site.coordinates.lng}
            </p>
          </div>

          <nav className="site-footer__col" aria-label="Footer navigation">
            <h2 className="mono-label site-footer__heading">Explore</h2>
            <ul>
              {footerNav.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="site-footer__col site-footer__services" aria-label="Services">
            <h2 className="mono-label site-footer__heading">Services</h2>
            <ul>
              {services.map((service) => (
                <li key={service.code}>
                  <a href="#services">{service.name}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-footer__col site-footer__connect">
            <h2 className="mono-label site-footer__heading">Connect</h2>
            <ul>
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              {socialLinks.map((social) => (
                <li key={social.label}>
                  <a href={social.href} target="_blank" rel="noopener noreferrer">
                    {social.label}
                    <ArrowUpRight />
                    <span className="visually-hidden"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>© {currentYear} GoBacolod. All rights reserved.</p>
          <p className="site-footer__place">Bacolod, Philippines</p>
          <a className="site-footer__top-link" href="#home">
            Back to top
            <ArrowUp />
          </a>
        </div>
      </div>
    </footer>
  )
}
