import { MapPin, MessageCircle, Phone } from 'lucide-react'
import { siteConfig } from '@/lib/site-config'

export function MobileActionBar() {
  return (
    <nav className="mobile-sticky-bar" aria-label="Quick contact actions">
      <a
        className="mobile-sticky-btn mobile-sticky-whatsapp"
        href={siteConfig.contact.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message Tapriwala Peelamedu on WhatsApp"
      >
        <MessageCircle aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
      <a
        className="mobile-sticky-btn mobile-sticky-call"
        href={siteConfig.contact.telHref}
        aria-label={`Call Tapriwala Peelamedu at ${siteConfig.contact.phoneDisplay}`}
      >
        <Phone aria-hidden="true" />
        <span>Call Now</span>
      </a>
      <a
        className="mobile-sticky-btn mobile-sticky-directions"
        href={siteConfig.links.googleMapsDirections}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Get Google Maps directions to Tapriwala Peelamedu"
      >
        <MapPin aria-hidden="true" />
        <span>Directions</span>
      </a>
    </nav>
  )
}
