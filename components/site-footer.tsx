import Link from 'next/link'
import { ArrowUpRight, MapPin, MessageCircle, Phone } from 'lucide-react'
import { BrandLogo } from '@/components/brand-logo'
import { InstagramIcon } from '@/components/instagram-icon'
import { TeaLeafMark } from '@/components/botanical-accents'
import { siteConfig } from '@/lib/site-config'

const footerLinks = [
  ['Home', '/'],
  ['Menu', '/menu'],
  ['Ambience', '/ambience'],
  ['Our story', '/our-story'],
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
          <p className="footer-subtext">
            {siteConfig.fullBusinessName} · {siteConfig.neighborhood}.
          </p>
          <div className="footer-social-block">
            <span className="footer-social-label">Follow us on social media</span>
            <a
              className="footer-social-link"
              href={siteConfig.links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Tapriwala Peelamedu on Instagram"
            >
              <InstagramIcon />
              <span>{siteConfig.links.instagramHandle}</span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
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
          <span className="footer-label">{siteConfig.neighborhood}</span>
          <a
            href={siteConfig.links.googleMapsDirections}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MapPin aria-hidden="true" /> {siteConfig.address.shortLine} <ArrowUpRight aria-hidden="true" />
          </a>
          <a href={siteConfig.contact.telHref}>
            <Phone aria-hidden="true" /> {siteConfig.contact.phoneDisplay}
          </a>
          <a href={siteConfig.contact.whatsappHref} target="_blank" rel="noopener noreferrer">
            <MessageCircle aria-hidden="true" /> WhatsApp Tapriwala <ArrowUpRight aria-hidden="true" />
          </a>
          <p className="footer-hours-note">{siteConfig.hours.summary}</p>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {siteConfig.brandName}. All rights reserved.</span>
          <span className="footer-bottom-right">
            <TeaLeafMark className="footer-leaf" /> Made for good chai breaks.
          </span>
        </div>
      </div>
    </footer>
  )
}
