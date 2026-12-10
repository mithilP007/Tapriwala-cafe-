'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play, Star, X } from 'lucide-react'
import { siteConfig } from '@/lib/site-config'

type ReviewCard = {
  src: string
  width: number
  height: number
  author: string
  alt: string
}

const customerReviews: ReviewCard[] = [
  {
    src: '/reviews/review-sathish.jpg',
    width: 375,
    height: 508,
    author: 'Sathish PS',
    alt: '5-star Google review by Sathish PS praising the chill vibe, good food, ambience, and overall experience at Tapriwala.',
  },
  {
    src: '/reviews/review-divyasree.jpg',
    width: 375,
    height: 508,
    author: 'Divyasree Sankurathri',
    alt: '5-star Google review by Divyasree Sankurathri praising the exotic pizza, pani puri, Adrak Elaichi Chai with saffron, and peaceful ambience.',
  },
  {
    src: '/reviews/review-poorna.jpg',
    width: 375,
    height: 508,
    author: 'Poorna Chandra',
    alt: '5-star Google review by Poorna Chandra praising the cheese corn Maggi, quiet atmosphere, and 5/5 food, service, and atmosphere.',
  },
  {
    src: '/reviews/review-pawan.jpg',
    width: 328,
    height: 443,
    author: 'Pawan Kalyan',
    alt: '5-star Google review by Pawan Kalyan praising the pleasant, comfortable ambience and welcoming vibe for friends and family.',
  },
  {
    src: '/reviews/review-ravi.jpg',
    width: 412,
    height: 573,
    author: 'Penubaku Ravi',
    alt: '5-star Google review by Penubaku Ravi praising the taste, variety of food options, location, and awesome ambience at Tapriwala Cafe.',
  },
  {
    src: '/reviews/review-lohith.jpg',
    width: 420,
    height: 573,
    author: 'Lohith Morampudi',
    alt: '5-star Google review by Lohith Morampudi recommending the Bun Muska with jam and must-try pizza, with 5/5 ratings.',
  },
]

export function CustomerReviews() {
  const [selected, setSelected] = useState<number | null>(null)
  const [paused, setPaused] = useState(false)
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
        setSelected((current) => (current === null ? null : (current + 1) % customerReviews.length))
      }
      if (event.key === 'ArrowLeft') {
        setSelected((current) =>
          current === null ? null : (current - 1 + customerReviews.length) % customerReviews.length,
        )
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selected])

  const activeReview = selected === null ? null : customerReviews[selected]

  const renderGroup = (groupKey: string, isDuplicate: boolean) => (
    <div className="reviews-marquee-group" aria-hidden={isDuplicate || undefined}>
      {customerReviews.map((review, index) => (
        <figure className="review-poster-card" key={`${groupKey}-${review.src}`}>
          <button
            type="button"
            className="review-poster-button"
            tabIndex={isDuplicate ? -1 : 0}
            onClick={() => setSelected(index)}
            aria-label={`Read customer review by ${review.author}`}
          >
            <span className="review-poster-media">
              <Image
                src={review.src}
                alt={isDuplicate ? '' : review.alt}
                width={review.width}
                height={review.height}
                sizes="(max-width: 760px) 240px, 280px"
              />
            </span>
          </button>
          <figcaption className="review-poster-caption">
            <span>{review.author}</span>
            <span>Google Review</span>
          </figcaption>
        </figure>
      ))}
    </div>
  )

  return (
    <section className="home-reviews section-shell" aria-labelledby="customer-reviews-title">
      <div className="home-reviews-head">
        <div>
          <p className="eyebrow">
            <span className="eyebrow-line" /> Customer Love
          </p>
          <h2 id="customer-reviews-title">
            Our Customer <em>Reviews.</em>
          </h2>
        </div>
        <div className="home-reviews-meta">
          <span className="home-reviews-stars" aria-hidden="true">
            <Star />
            <Star />
            <Star />
            <Star />
            <Star />
          </span>
          <p>Genuine Google reviews shared by Peelamedu guests who dropped by for chai and bites.</p>
          <div className="home-reviews-actions">
            <a
              className="text-link"
              href={siteConfig.links.googleReviews}
              target="_blank"
              rel="noopener noreferrer"
            >
              View Google reviews <ArrowUpRight aria-hidden="true" />
            </a>
            <button
              type="button"
              className="reviews-pause-btn"
              onClick={() => setPaused((prev) => !prev)}
              aria-pressed={paused}
              aria-label={paused ? 'Play reviews carousel' : 'Pause reviews carousel'}
            >
              {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
              <span>{paused ? 'Play' : 'Pause'}</span>
            </button>
          </div>
        </div>
      </div>

      <div
        className={`reviews-marquee${paused ? ' is-paused' : ''}`}
        role="region"
        aria-label="Customer reviews carousel"
      >
        <div className="reviews-marquee-track">
          {renderGroup('primary', false)}
          {renderGroup('duplicate', true)}
        </div>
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
          aria-label="Close customer review"
        >
          <X aria-hidden="true" />
        </button>
        {activeReview && (
          <figure>
            <div className="review-lightbox-image">
              <Image
                src={activeReview.src}
                alt={activeReview.alt}
                width={activeReview.width}
                height={activeReview.height}
                sizes="92vw"
              />
            </div>
            <figcaption>
              <strong>{activeReview.author}</strong> — Verified Peelamedu Google Review
            </figcaption>
          </figure>
        )}
        <div className="gallery-lightbox-controls">
          <button
            type="button"
            onClick={() =>
              setSelected((current) =>
                current === null ? null : (current - 1 + customerReviews.length) % customerReviews.length,
              )
            }
            aria-label="Previous review"
          >
            <ArrowLeft aria-hidden="true" /> Previous
          </button>
          <span aria-live="polite">
            {selected === null ? 0 : selected + 1} / {customerReviews.length}
          </span>
          <button
            type="button"
            onClick={() =>
              setSelected((current) => (current === null ? null : (current + 1) % customerReviews.length))
            }
            aria-label="Next review"
          >
            Next <ArrowRight aria-hidden="true" />
          </button>
        </div>
      </dialog>
    </section>
  )
}
