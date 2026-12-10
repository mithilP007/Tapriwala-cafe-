'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, X, ZoomIn } from 'lucide-react'

export type AmbienceSpace = {
  src: string
  alt: string
  caption: string
  className: string
}

const spaces: AmbienceSpace[] = [
  {
    src: '/tapriwala-interior.webp',
    alt: 'Tapriwala Peelamedu interior with arched windows, white textured walls, timber tables and black chairs',
    caption: 'Arched windows, textured white walls and warm timber seating',
    className: 'ambience-photo ambience-photo-feature',
  },
  {
    src: '/tapriwala-arch-corner.jpg',
    alt: 'Sunlit arched steel window beside a vintage bicycle planter stand and tall arched shelf inside Tapriwala Peelamedu',
    caption: 'Sunlit arched window nook & indoor greenery corner',
    className: 'ambience-photo ambience-photo-portrait',
  },
  {
    src: '/tapriwala-entrance.jpg',
    alt: 'Tapriwala Peelamedu brick-framed doorway under an ornate wrought-iron canopy with glowing Tapriwala sign inside',
    caption: 'Brick doorway, wrought-iron canopy & warm glowing welcome',
    className: 'ambience-photo ambience-photo-portrait',
  },
  {
    src: '/tapriwala-exterior.webp',
    alt: 'Tapriwala exterior with brick-framed arches and welcoming outdoor seating in Peelamedu',
    caption: 'A warm welcome from the Peelamedu streetfront',
    className: 'ambience-photo',
  },
  {
    src: '/tapriwala-table.webp',
    alt: 'Chai and cafe favourites served on a rich wooden table at Tapriwala Peelamedu',
    caption: 'Your chai break, served at the table',
    className: 'ambience-photo',
  },
]

export function AmbienceGallery() {
  const [selected, setSelected] = useState<number | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (selected !== null && !dialog.open) dialog.showModal()
    if (selected === null && dialog.open) dialog.close()
  }, [selected])

  useEffect(() => {
    if (selected === null) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        setSelected((current) => (current === null ? null : (current + 1) % spaces.length))
      }
      if (event.key === 'ArrowLeft') {
        setSelected((current) => (current === null ? null : (current - 1 + spaces.length) % spaces.length))
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selected])

  const activeSpace = selected === null ? null : spaces[selected]

  return (
    <>
      <section className="ambience-editorial section-shell" aria-label="Tapriwala Peelamedu café photographs">
        {spaces.map((space, index) => (
          <figure className={space.className} key={space.src}>
            <button
              type="button"
              className="ambience-photo-trigger"
              onClick={() => setSelected(index)}
              aria-label={`View full-screen photograph: ${space.caption}`}
            >
              <div className="ambience-photo-media">
                <Image
                  src={space.src}
                  alt={space.alt}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 760px) 92vw, 48vw"
                />
              </div>
              <span className="ambience-photo-zoom" aria-hidden="true">
                <ZoomIn /> View
              </span>
            </button>
            <figcaption>{space.caption}</figcaption>
          </figure>
        ))}
      </section>

      <dialog
        className="gallery-lightbox"
        ref={dialogRef}
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) setSelected(null)
        }}
      >
        <button
          type="button"
          className="gallery-lightbox-close"
          onClick={() => setSelected(null)}
          aria-label="Close photograph"
        >
          <X aria-hidden="true" />
        </button>
        {activeSpace && (
          <figure>
            <div className="gallery-lightbox-image">
              <Image src={activeSpace.src} alt={activeSpace.alt} fill sizes="92vw" />
            </div>
            <figcaption>{activeSpace.caption}</figcaption>
          </figure>
        )}
        <div className="gallery-lightbox-controls">
          <button
            type="button"
            onClick={() =>
              setSelected((current) => (current === null ? null : (current - 1 + spaces.length) % spaces.length))
            }
            aria-label="Previous photograph"
          >
            <ArrowLeft aria-hidden="true" /> Previous
          </button>
          <span aria-live="polite">
            {selected === null ? 0 : selected + 1} / {spaces.length}
          </span>
          <button
            type="button"
            onClick={() => setSelected((current) => (current === null ? null : (current + 1) % spaces.length))}
            aria-label="Next photograph"
          >
            Next <ArrowRight aria-hidden="true" />
          </button>
        </div>
      </dialog>
    </>
  )
}
