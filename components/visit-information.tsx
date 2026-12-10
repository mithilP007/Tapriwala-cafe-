'use client'

import { useState } from 'react'
import { ArrowUpRight, Check, Clock3, Copy, MapPin, MessageCircle, Phone } from 'lucide-react'
import { siteConfig } from '@/lib/site-config'

export function VisitInformation({ compact = false }: { compact?: boolean }) {
  const [copied, setCopied] = useState(false)

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.address.full)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className={compact ? 'visit-information visit-information-compact' : 'visit-information'}>
      <div className="visit-panel">
        <article className="visit-card address-card">
          <MapPin aria-hidden="true" />
          <p className="card-label">Our location</p>
          <p className="visit-card-name">{siteConfig.fullBusinessName}</p>
          <address>{siteConfig.address.full}</address>
          <div className="visit-address-actions">
            <a
              className="button button-primary visit-directions-btn"
              href={siteConfig.links.googleMapsDirections}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get directions <ArrowUpRight aria-hidden="true" />
            </a>
            <button
              type="button"
              className="button button-outline visit-copy-btn"
              onClick={copyAddress}
              aria-label="Copy café address"
            >
              {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
              <span>{copied ? 'Copied' : 'Copy address'}</span>
            </button>
          </div>
          {!compact && (
            <iframe
              className="map-preview"
              title="Map showing Tapriwala in Peelamedu, Coimbatore"
              src={siteConfig.links.googleMapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          )}
        </article>

        <article className="visit-card">
          <Clock3 aria-hidden="true" />
          <p className="card-label">Opening hours</p>
          <div className="hours-row">
            <span>{siteConfig.hours.openDays}</span>
            <span>{siteConfig.hours.openTime}</span>
          </div>
          <div className="hours-row">
            <span>{siteConfig.hours.closedDay}</span>
            <span className="closed-label">Closed</span>
          </div>
          <p className="card-note">
            Drop by for an unhurried chai break, evening snacks, or dinner bowls in Peelamedu.
          </p>
        </article>

        <article className="visit-card contact-card">
          <Phone aria-hidden="true" />
          <p className="card-label">Contact &amp; table reservations</p>
          <a className="phone-number" href={siteConfig.contact.telHref}>
            {siteConfig.contact.phoneDisplay}
          </a>
          <div className="visit-contact-actions">
            <a className="button button-primary visit-directions-btn" href={siteConfig.contact.telHref}>
              <Phone aria-hidden="true" /> Call now
            </a>
            <a
              className="button button-outline visit-directions-btn"
              href={siteConfig.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle aria-hidden="true" /> WhatsApp
            </a>
          </div>
          <p className="card-note">Reserve a table or view our verified dining listings:</p>
          <div className="booking-links">
            <a href={siteConfig.links.zomatoDineIn} target="_blank" rel="noopener noreferrer">
              Zomato Dine-in <ArrowUpRight aria-hidden="true" />
            </a>
            <a href={siteConfig.links.districtDineIn} target="_blank" rel="noopener noreferrer">
              District Dining <ArrowUpRight aria-hidden="true" />
            </a>
            <a href={siteConfig.links.swiggyDineout} target="_blank" rel="noopener noreferrer">
              Swiggy Dineout <ArrowUpRight aria-hidden="true" />
            </a>
            {siteConfig.links.instagram && (
              <a href={siteConfig.links.instagram} target="_blank" rel="noopener noreferrer">
                Instagram <ArrowUpRight aria-hidden="true" />
              </a>
            )}
          </div>
        </article>
      </div>
    </div>
  )
}
