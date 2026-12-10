import Link from 'next/link'
import { ArrowUpRight, MapPin, Phone } from 'lucide-react'
import { BrandLogo } from '@/components/brand-logo'
import { TeaLeafMark } from '@/components/botanical-accents'

const footerLinks = [
  ['Home', '/'],
  ['Menu', '/menu'],
  ['Ambience', '/ambience'],
  ['Visit us', '/visit-us'],
] as const

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-wave" aria-hidden="true">
        <svg viewBox="0 0 1440 54" preserveAspectRatio="none">
          <path d="M0,48 C340,-6 1100,-6 1440,48 L1440,54 L0,54 Z" fill="#351A0B" />
        </svg>
      </div>
      <div className="footer-inner section-shell">
        <div className="footer-brand">
          <BrandLogo footer />
          <p className="footer-tagline">GOOD FOOD. GREAT CHAI. ALWAYS.</p>
          <p className="footer-subtext">Contemporary tea café in Peelamedu, Coimbatore.</p>
        </div>
        <nav className="footer-nav" aria-label="Footer navigation">
          <span className="footer-label">Explore Tapriwala</span>
          {footerLinks.map(([label, href]) => (
            <Link href={href} key={href}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="footer-contact">
          <span className="footer-label">Peelamedu, Coimbatore</span>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Tapriwala+415+Sowripalayam+Road+Peelamedu+Coimbatore"
            target="_blank"
            rel="noreferrer"
          >
            <MapPin aria-hidden="true" /> 415, Sowripalayam Road, Peelamedu <ArrowUpRight aria-hidden="true" />
          </a>
          <a href="tel:+918098511777">
            <Phone aria-hidden="true" /> 080985 11777
          </a>
          <p className="footer-hours-note">Tue – Sun · 12 PM – 10 PM (Mon Closed)</p>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Tapriwala. All rights reserved.</span>
          <span className="footer-bottom-right">
            <TeaLeafMark className="footer-leaf" /> Made for good chai breaks.
          </span>
        </div>
      </div>
    </footer>
  )
}
