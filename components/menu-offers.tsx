'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, X, ZoomIn } from 'lucide-react'

type OfferPoster = {
  src: string
  width: number
  height: number
  title: string
  tag: string
  summary: string
  alt: string
}

const offerPosters: OfferPoster[] = [
  {
    src: '/offer-rice-bowls.jpg',
    width: 864,
    height: 1152,
    tag: 'New Addition',
    title: 'Rice Bowls',
    summary:
      'Spicy Butter Garlic Paneer Rice Bowl ₹180 · Baked Mexican Rice Bowl ₹230 · Ema Datshi Rice Bowl ₹160 · Tawa Pulav Cup ₹80',
    alt: 'Tapriwala Peelamedu Rice Bowls poster featuring Spicy Butter Garlic Paneer Rice Bowl at ₹180, Baked Mexican Rice Bowl at ₹230, Ema Datshi Rice Bowl at ₹160, and Tawa Pulav Cup at ₹80.',
  },
  {
    src: '/offer-meals-delight.jpg',
    width: 744,
    height: 1108,
    tag: 'Meals & Combos',
    title: 'Meals Delight',
    summary:
      'Paneer Butter Masala & Paratha · Rajma & Jeera Rice · Pindi Chana Masala & Bhatura · Soya Koftas with Chapati · Potato, Paneer & Koki Parathas with Curd & Pickle',
    alt: 'Tapriwala Peelamedu Meals Delight poster featuring Paneer Butter Masala and Paratha, Rajma and Jeera Rice, Pindi Chana Masala and Bhatura, Soya Koftas with Chapati, and Potato, Paneer, and Koki Parathas with Curd and Pickle.',
  },
]

export function MenuOffers() {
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
        setSelected((current) => (current === null ? null : (current + 1) % offerPosters.length))
      }
      if (event.key === 'ArrowLeft') {
        setSelected((current) =>
          current === null ? null : (current - 1 + offerPosters.length) % offerPosters.length,
        )
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selected])

  const activePoster = selected === null ? null : offerPosters[selected]

  return (
    <>
      <div className="menu-offers-grid">
        {offerPosters.map((poster, index) => (
          <figure className="menu-offer-card" key={poster.src}>
            <button
              type="button"
              className="menu-offer-trigger"
              onClick={() => setSelected(index)}
              aria-label={`View ${poster.title} poster in full clarity`}
            >
              <span className="menu-offer-media">
                <Image
                  src={poster.src}
                  alt={poster.alt}
                  width={poster.width}
                  height={poster.height}
                  sizes="(max-width: 760px) 92vw, 44vw"
                  quality={100}
                />
              </span>
              <span className="menu-offer-zoom" aria-hidden="true">
                <ZoomIn /> View full size
              </span>
            </button>
            <figcaption className="menu-offer-caption">
              <span className="menu-offer-tag">{poster.tag}</span>
              <h3>{poster.title}</h3>
              <p>{poster.summary}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      <dialog
        className="gallery-lightbox menu-offer-lightbox"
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
          aria-label="Close offer poster"
        >
          <X aria-hidden="true" />
        </button>
        {activePoster && (
          <figure>
            <div className="menu-offer-lightbox-image">
              <Image
                src={activePoster.src}
                alt={activePoster.alt}
                width={activePoster.width}
                height={activePoster.height}
                sizes="92vw"
                quality={100}
              />
            </div>
            <figcaption>
              <strong>{activePoster.title}</strong> — {activePoster.summary}
            </figcaption>
          </figure>
        )}
        <div className="gallery-lightbox-controls">
          <button
            type="button"
            onClick={() =>
              setSelected((current) =>
                current === null ? null : (current - 1 + offerPosters.length) % offerPosters.length,
              )
            }
            aria-label="Previous offer poster"
          >
            <ArrowLeft aria-hidden="true" /> Previous
          </button>
          <span aria-live="polite">
            {selected === null ? 0 : selected + 1} / {offerPosters.length}
          </span>
          <button
            type="button"
            onClick={() =>
              setSelected((current) => (current === null ? null : (current + 1) % offerPosters.length))
            }
            aria-label="Next offer poster"
          >
            Next <ArrowRight aria-hidden="true" />
          </button>
        </div>
      </dialog>
    </>
  )
}
