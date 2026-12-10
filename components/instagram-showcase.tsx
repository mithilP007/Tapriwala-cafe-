'use client'

import Image from 'next/image'
import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { InstagramIcon } from '@/components/instagram-icon'
import { instagramConfig, instagramHighlights } from '@/lib/instagram-data'

export function InstagramShowcase() {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({})

  if (!instagramConfig.profileUrl) return null

  return (
    <section className="home-instagram section-shell" aria-labelledby="instagram-vibe-title">
      <div className="home-instagram-head">
        <div>
          <p className="eyebrow">
            <InstagramIcon /> {instagramConfig.eyebrow} · {instagramConfig.handle}
          </p>
          <h2 id="instagram-vibe-title">
            FOLLOW THE TAPRIWALA <em>VIBE</em>
          </h2>
          <p className="home-instagram-sub">{instagramConfig.subtitle}</p>
        </div>
        <a
          className="button button-outline home-instagram-cta"
          href={instagramConfig.profileUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <InstagramIcon /> {instagramConfig.ctaLabel} <ArrowUpRight aria-hidden="true" />
        </a>
      </div>

      {instagramHighlights.length > 0 ? (
        <div className="instagram-grid">
          {instagramHighlights.map((item) => {
            const href = item.postUrl || instagramConfig.profileUrl
            const failed = Boolean(failedImages[item.id])

            return (
              <a
                key={item.id}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="instagram-card"
                aria-label={`${item.label} — View on Instagram`}
              >
                <div className="instagram-card-media">
                  {!failed ? (
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 720px) 46vw, 24vw"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [item.id]: true,
                        }))
                      }
                    />
                  ) : (
                    <div className="instagram-card-fallback">
                      <InstagramIcon />
                      <span>{instagramConfig.handle}</span>
                    </div>
                  )}
                  <span className="instagram-card-overlay" aria-hidden="true">
                    <InstagramIcon />
                    <span>View on Instagram</span>
                  </span>
                </div>
                <span className="instagram-card-caption">
                  <span>{item.label}</span>
                  <ArrowUpRight aria-hidden="true" />
                </span>
              </a>
            )
          })}
        </div>
      ) : (
        <div className="instagram-fallback-banner">
          <InstagramIcon />
          <p>See daily chai pours and café moments on {instagramConfig.handle}.</p>
          <a
            className="button button-primary"
            href={instagramConfig.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {instagramConfig.ctaLabel} <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      )}
    </section>
  )
}
