'use client'

import dynamic from 'next/dynamic'
import Image from 'next/image'
import { forwardRef, useCallback, useEffect, useRef, useState } from 'react'
import { Maximize2, Minimize2, X } from 'lucide-react'
import {
  categoryPageMap,
  chitChaatSection,
  coolersSection,
  cornSection,
  desiFlavours,
  dessertSection,
  exoticFlavours,
  icedTeaSection,
  milkshakesSection,
  pakorasSection,
  sandwichesLeftSection,
  sandwichesRightSection,
  teaCombinationRows,
  teaFlavourGrid,
  teaSpecials,
  teaTimeSnackSection,
  vadaPavSection,
  weRecommendThreeFlavours,
  weRecommendTwoFlavours,
  wrapsSection,
  type MenuSectionBlock,
} from '@/lib/menu-data'

type FlipBookHandle = {
  pageFlip: () => {
    flipNext: () => void
    flipPrev: () => void
    turnToPage?: (pageNum: number) => void
    getCurrentPageIndex: () => number
  }
}

type FlipBookComponentProps = {
  ref?: React.Ref<FlipBookHandle>
  width: number
  height: number
  startPage: number
  size: 'fixed' | 'stretch'
  minWidth: number
  maxWidth: number
  minHeight: number
  maxHeight: number
  showCover: boolean
  drawShadow: boolean
  maxShadowOpacity: number
  flippingTime: number
  useMouseEvents: boolean
  mobileScrollSupport: boolean
  swipeDistance: number
  onFlip: (event: { data: number }) => void
  onInit: () => void
  className?: string
  children: React.ReactNode
}

const FlipBook = dynamic(() => import('react-pageflip'), {
  ssr: false,
}) as unknown as React.ComponentType<FlipBookComponentProps>

const BookPage = forwardRef<HTMLDivElement, { children: React.ReactNode; className?: string }>(
  function BookPage({ children, className = '' }, ref) {
    return (
      <article ref={ref} className={`book-page ${className}`}>
        {children}
      </article>
    )
  },
)

function MenuSectionTable({ block, compact = false }: { block: MenuSectionBlock; compact?: boolean }) {
  return (
    <div className={compact ? 'pm-section pm-section-compact' : 'pm-section'}>
      <div className="pm-section-head">
        <div>
          <h3>{block.heading}</h3>
          {block.subtitle && <p className="pm-subtitle">({block.subtitle})</p>}
        </div>
        {block.priceColumns && (
          <div className="pm-price-cols">
            {block.priceColumns.map((col, idx) => (
              <span key={idx}>{col}</span>
            ))}
          </div>
        )}
      </div>
      <ul className="pm-list">
        {block.items.map((item) => (
          <li key={item.name} className={item.note ? 'pm-item-with-note' : undefined}>
            <div className="pm-item-row">
              <span className="pm-item-name">{item.name}</span>
              {item.price && <span className="pm-item-price">{item.price}</span>}
              {item.secondPrice && <span className="pm-item-price">{item.secondPrice}</span>}
            </div>
            {item.note && <p className="pm-item-note">{item.note}</p>}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function MenuFlipbook({
  initialCategory,
  autoOpenKey = 0,
}: {
  initialCategory?: string
  autoOpenKey?: number
}) {
  const bookRef = useRef<FlipBookHandle | null>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const startPage = initialCategory && categoryPageMap[initialCategory] ? categoryPageMap[initialCategory] : 0
  const totalPages = 10
  const [opened, setOpened] = useState(startPage > 0 || autoOpenKey > 0)
  const [page, setPage] = useState(startPage)
  const [bookReady, setBookReady] = useState(false)
  const [fullscreen, setFullscreen] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  }, [])

  useEffect(() => {
    if (autoOpenKey > 0) {
      setOpened(true)
    }
  }, [autoOpenKey])

  const syncPage = useCallback((event: { data: number }) => setPage(event.data), [])
  const turn = useCallback((direction: 'next' | 'previous') => {
    if (direction === 'next') bookRef.current?.pageFlip().flipNext()
    else bookRef.current?.pageFlip().flipPrev()
  }, [])

  useEffect(() => {
    if (initialCategory && stageRef.current) {
      stageRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }, [initialCategory])

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (!opened || !bookReady) return
      if (event.key === 'ArrowRight') turn('next')
      if (event.key === 'ArrowLeft') turn('previous')
      if (event.key === 'Escape' && fullscreen) document.exitFullscreen?.()
    }
    function onFullscreenChange() {
      setFullscreen(Boolean(document.fullscreenElement))
    }
    window.addEventListener('keydown', onKeyDown)
    document.addEventListener('fullscreenchange', onFullscreenChange)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('fullscreenchange', onFullscreenChange)
    }
  }, [bookReady, fullscreen, opened, turn])

  const toggleFullscreen = async () => {
    if (document.fullscreenElement) await document.exitFullscreen?.()
    else await stageRef.current?.requestFullscreen?.()
  }

  return (
    <section className="flipbook-section" aria-label="Interactive Tapriwala menu book">
      {!opened ? (
        <button
          type="button"
          className="book-cover-button"
          onClick={() => {
            setPage(0)
            setBookReady(false)
            setOpened(true)
          }}
          aria-label="Open the Tapriwala menu book"
        >
          <Image src="/tapriwala-logo.png" alt="Tapriwala" width={240} height={120} className="cover-logo" />
          <span className="cover-kicker">Tea · Snacks · Good Times</span>
          <span className="cover-title">
            The Tapriwala<br />
            Menu
          </span>
          <span className="cover-open">
            Open menu <span aria-hidden="true">↗</span>
          </span>
          <span className="cover-page-edge" aria-hidden="true" />
        </button>
      ) : (
        <div className="menu-book-stage" ref={stageRef}>
          <div className="book-toolbar">
            <p>
              <span className="eyebrow-line" /> Tapriwala · printed menu
            </p>
            <div className="book-toolbar-actions">
              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label={fullscreen ? 'Exit fullscreen' : 'View fullscreen'}
              >
                {fullscreen ? <Minimize2 /> : <Maximize2 />}
              </button>
              <button
                type="button"
                onClick={() => {
                  setOpened(false)
                  setPage(0)
                  setBookReady(false)
                }}
                aria-label="Close menu book"
              >
                <X />
              </button>
            </div>
          </div>

          <div className="book-frame" id="menu-book">
            <FlipBook
              ref={bookRef}
              width={430}
              height={620}
              startPage={startPage}
              size="stretch"
              minWidth={280}
              maxWidth={460}
              minHeight={420}
              maxHeight={650}
              showCover
              drawShadow
              maxShadowOpacity={0.32}
              flippingTime={reducedMotion ? 80 : 850}
              useMouseEvents
              mobileScrollSupport
              swipeDistance={24}
              onFlip={syncPage}
              onInit={() => {
                setBookReady(true)
                setPage(startPage)
              }}
              className="tapriwala-flipbook"
            >
              {/* Front Cover */}
              <BookPage className="book-cover-page">
                <div className="book-page-content cover-inner">
                  <Image src="/tapriwala-logo.png" alt="Tapriwala" width={190} height={95} />
                  <p className="page-kicker">Tea · Snacks · Good Times</p>
                  <h2>
                    The Tapriwala<br />
                    Menu
                  </h2>
                  <span className="page-cover-rule" />
                  <p>Good Food. Great Chai. Always.</p>
                </div>
              </BookPage>

              {/* Page 1: Teas for You */}
              <BookPage className="pm-page">
                <div className="pm-page-inner">
                  <div className="pm-tea-hero-title">
                    <span className="pm-script-header">Teas for You</span>
                  </div>
                  <div className="pm-section pm-section-compact">
                    <div className="pm-section-head">
                      <h3>Combination</h3>
                      <div className="pm-price-cols">
                        <span>₹</span>
                      </div>
                    </div>
                    <ul className="pm-list">
                      {teaCombinationRows.map((row) => (
                        <li key={row.name} className="pm-item-row">
                          <span className="pm-item-name">{row.name}</span>
                          <span className="pm-item-price">{row.price}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pm-tea-chips" aria-label="Tea flavour choices">
                    {teaFlavourGrid.map((flavour) => (
                      <div key={flavour} className="pm-tea-chip">
                        <span className="pm-tea-dot" aria-hidden="true" />
                        <span>{flavour}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pm-specials-box">
                    <h3>Our Special</h3>
                    <div className="pm-specials-grid">
                      {teaSpecials.map((special) => (
                        <div key={special.name} className="pm-special-card">
                          <span className="pm-special-name">{special.name}</span>
                          <span className="pm-special-price">{special.price}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </BookPage>

              {/* Page 2: We Recommend, Desi & Exotic Flavours */}
              <BookPage className="pm-page">
                <div className="pm-page-inner">
                  <h2 className="pm-recommend-title">We Recommend</h2>

                  <div className="pm-combo-block">
                    <div className="pm-combo-head">
                      <span>2 Flavours Combinations</span>
                      <span className="pm-combo-prices">₹43</span>
                    </div>
                    <div className="pm-combo-grid">
                      {weRecommendTwoFlavours.map((combo) => (
                        <span key={combo}>{combo}</span>
                      ))}
                    </div>
                  </div>

                  <div className="pm-combo-block">
                    <div className="pm-combo-head">
                      <span>3 Flavours Combinations</span>
                      <span className="pm-combo-prices">₹48 / ₹63</span>
                    </div>
                    <div className="pm-combo-grid">
                      {weRecommendThreeFlavours.map((combo) => (
                        <span key={combo}>{combo}</span>
                      ))}
                    </div>
                  </div>

                  <MenuSectionTable
                    compact
                    block={{
                      heading: 'Desi Flavour',
                      priceColumns: ['₹'],
                      items: desiFlavours,
                    }}
                  />

                  <div className="pm-section pm-section-compact">
                    <div className="pm-section-head">
                      <h3>Exotic Flavours</h3>
                      <div className="pm-price-cols pm-price-cols-two">
                        <span>Cutting ₹</span>
                        <span>Full ₹</span>
                      </div>
                    </div>
                    <ul className="pm-list">
                      {exoticFlavours.map((item) => (
                        <li key={item.name} className="pm-item-row pm-item-row-two">
                          <span className="pm-item-name">{item.name}</span>
                          <span className="pm-item-price">{item.price}</span>
                          <span className="pm-item-price">{item.secondPrice}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </BookPage>

              {/* Page 3: Vada Pav & Chit Chaat */}
              <BookPage className="pm-page">
                <div className="pm-page-inner">
                  <div className="pm-banner-photo">
                    <Image
                      src="/dish-raj-kachori.jpg"
                      alt="Tapriwala chaat & vada pav selection"
                      fill
                      sizes="360px"
                    />
                  </div>
                  <MenuSectionTable compact block={vadaPavSection} />
                  <MenuSectionTable compact block={chitChaatSection} />
                </div>
              </BookPage>

              {/* Page 4: Tea Time Snack, Corn & Pakoras */}
              <BookPage className="pm-page pm-page-tabbed">
                <div className="pm-page-inner">
                  <MenuSectionTable compact block={teaTimeSnackSection} />
                  <MenuSectionTable compact block={cornSection} />
                  <MenuSectionTable compact block={pakorasSection} />
                </div>
                <span className="pm-side-tab" aria-hidden="true">
                  TEA TIME SNACKS
                </span>
              </BookPage>

              {/* Page 5: Sandwiches */}
              <BookPage className="pm-page">
                <div className="pm-page-inner">
                  <div className="pm-banner-photo">
                    <Image
                      src="/dish-pasta-sandwich.jpg"
                      alt="Tapriwala grilled sandwiches"
                      fill
                      sizes="360px"
                    />
                  </div>
                  <MenuSectionTable block={sandwichesLeftSection} />
                </div>
              </BookPage>

              {/* Page 6: Tapriwala Special Sandwiches, Wraps & Rolls, Dessert */}
              <BookPage className="pm-page pm-page-tabbed">
                <div className="pm-page-inner">
                  <MenuSectionTable compact block={sandwichesRightSection} />
                  <MenuSectionTable compact block={wrapsSection} />
                  <MenuSectionTable compact block={dessertSection} />
                </div>
                <span className="pm-side-tab" aria-hidden="true">
                  SPECIAL SANDWICHES
                </span>
              </BookPage>

              {/* Page 7: Iced Tea & Refreshing Coolers */}
              <BookPage className="pm-page">
                <div className="pm-page-inner">
                  <div className="pm-banner-photo">
                    <Image
                      src="/tapriwala-chai-hero.webp"
                      alt="Tapriwala chilled coolers & teas"
                      fill
                      sizes="360px"
                    />
                  </div>
                  <MenuSectionTable compact block={icedTeaSection} />
                  <MenuSectionTable compact block={coolersSection} />
                </div>
              </BookPage>

              {/* Page 8: Milkshakes */}
              <BookPage className="pm-page pm-page-tabbed">
                <div className="pm-page-inner">
                  <MenuSectionTable compact block={milkshakesSection} />
                </div>
                <span className="pm-side-tab" aria-hidden="true">
                  MILKSHAKES
                </span>
              </BookPage>

              {/* Back Cover */}
              <BookPage className="book-back-page">
                <div className="book-page-content cover-inner">
                  <Image src="/tapriwala-logo.png" alt="Tapriwala" width={170} height={85} />
                  <span className="page-cover-rule" />
                  <p>
                    Find us in Peelamedu,<br />
                    Coimbatore.
                  </p>
                  <span className="page-kicker">Come by for a chai break</span>
                </div>
              </BookPage>
            </FlipBook>
          </div>

          <div className="book-controls">
            <button type="button" onClick={() => turn('previous')} disabled={!bookReady || page === 0}>
              Previous
            </button>
            <span className="font-mono" aria-live="polite">
              Page {Math.min(page + 1, totalPages)} <i>/</i> {totalPages}
            </span>
            <button
              type="button"
              onClick={() => turn('next')}
              disabled={!bookReady || page >= totalPages - 1}
            >
              Next
            </button>
          </div>
          <p className="book-hint">
            Turn a page by clicking its edge, dragging a corner, or using your arrow keys.
          </p>
        </div>
      )}
    </section>
  )
}
