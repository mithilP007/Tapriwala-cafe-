'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react'

type Photograph = {
  src: string
  alt: string
  caption: string
  category: 'Café' | 'Chai'
  className: string
}

const photographs: Photograph[] = [
  {
    src: '/tapriwala-interior.png',
    alt: 'Tapriwala dining room with arched windows, white textured walls, timber tables and black chairs',
    caption: 'Room for a proper chai break',
    category: 'Café',
    className: 'gallery-card gallery-card-wide',
  },
  {
    src: '/tapriwala-exterior.png',
    alt: 'Tapriwala cafe exterior with brick arches and outdoor seating in Peelamedu',
    caption: 'A warm welcome in Peelamedu',
    category: 'Café',
    className: 'gallery-card',
  },
  {
    src: '/tapriwala-table.png',
    alt: 'Chai and cafe favourites arranged on a wooden table',
    caption: 'A cup and something delicious',
    category: 'Chai',
    className: 'gallery-card',
  },
  {
    src: '/tapriwala-chai-hero.png',
    alt: 'A freshly brewed glass of masala chai on a wooden coaster with cardamom and tea leaves',
    caption: 'Freshly brewed, in every cup',
    category: 'Chai',
    className: 'gallery-card',
  },
]

export function CafeGallery({ standalone = false }: { standalone?: boolean }) {
  const [selected, setSelected] = useState<number | null>(null)
  const [category, setCategory] = useState('All')
  const dialogRef = useRef<HTMLDialogElement>(null)

  const visiblePhotos = useMemo(
    () => (category === 'All' ? photographs : photographs.filter((photo) => photo.category === category)),
    [category],
  )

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
        setSelected((current) => (current === null ? null : (current + 1) % visiblePhotos.length))
      }
      if (event.key === 'ArrowLeft') {
        setSelected((current) =>
          current === null ? null : (current - 1 + visiblePhotos.length) % visiblePhotos.length,
        )
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selected, visiblePhotos.length])

  const activePhoto = selected === null ? null : visiblePhotos[selected]

  return (
    <section
      className={`cafe-gallery section-shell${standalone ? ' cafe-gallery-standalone' : ''}`}
      id={standalone ? undefined : 'gallery'}
      aria-labelledby={standalone ? 'gallery-title' : undefined}
      aria-label={standalone ? undefined : 'Tapriwala photo gallery'}
    >
      {standalone && (
        <div className="gallery-heading">
          <div>
            <Link className="back-link" href="/">
              <ArrowLeft aria-hidden="true" /> Back to Tapriwala
            </Link>
            <p className="eyebrow">
              <span className="eyebrow-line" /> Inside &amp; around the café
            </p>
            <h1 className="gallery-title" id="gallery-title">
              Moments at<br />
              <em>Tapriwala.</em>
            </h1>
          </div>
          <p>
            Take a closer look at our Peelamedu café, its welcoming arched-window interior, and the chai and food we serve.
          </p>
        </div>
      )}

      {standalone && (
        <div className="gallery-filters" aria-label="Filter photographs">
          {['All', 'Café', 'Chai'].map((option) => (
            <button
              type="button"
              key={option}
              className={category === option ? 'filter-chip is-active' : 'filter-chip'}
              aria-pressed={category === option}
              onClick={() => {
                setCategory(option)
                setSelected(null)
              }}
            >
              {option}
            </button>
          ))}
        </div>
      )}

      <div className="gallery-grid">
        {visiblePhotos.map((photo, index) => (
          <figure className={photo.className} key={photo.src}>
            <button
              className="gallery-photo"
              type="button"
              onClick={() => setSelected(index)}
              aria-label={`View larger: ${photo.caption}`}
            >
              <span className="gallery-image-wrap">
                <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 640px) 86vw, 48vw" />
              </span>
            </button>
            <figcaption>{photo.caption}</figcaption>
          </figure>
        ))}
      </div>

      {!standalone && (
        <div className="gallery-footer">
          <span className="gallery-note">A few favourite corners of Tapriwala</span>
          <Link className="text-link" href="/gallery">
            Explore the gallery <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      )}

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
          aria-label="Close photo"
        >
          <X aria-hidden="true" />
        </button>
        {activePhoto && (
          <figure>
            <div className="gallery-lightbox-image">
              <Image src={activePhoto.src} alt={activePhoto.alt} fill sizes="92vw" />
            </div>
            <figcaption>{activePhoto.caption}</figcaption>
          </figure>
        )}
        {visiblePhotos.length > 1 && (
          <div className="gallery-lightbox-controls">
            <button
              type="button"
              onClick={() =>
                setSelected((current) =>
                  current === null ? null : (current - 1 + visiblePhotos.length) % visiblePhotos.length,
                )
              }
              aria-label="Previous photo"
            >
              <ArrowLeft aria-hidden="true" /> Previous
            </button>
            <span aria-live="polite">
              {selected === null ? 0 : selected + 1} / {visiblePhotos.length}
            </span>
            <button
              type="button"
              onClick={() =>
                setSelected((current) => (current === null ? null : (current + 1) % visiblePhotos.length))
              }
              aria-label="Next photo"
            >
              Next <ArrowRight aria-hidden="true" />
            </button>
          </div>
        )}
      </dialog>
    </section>
  )
}
