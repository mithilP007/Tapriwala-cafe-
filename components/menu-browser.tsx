'use client'

import Image from 'next/image'
import { useSearchParams } from 'next/navigation'
import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowUpRight, BookOpen, Download, Search, Sparkles, X } from 'lucide-react'
import {
  digitalMenuCategories,
  menuOwnerConfirmationConfig,
  type DigitalMenuItem,
} from '@/lib/menu-data'
import { siteConfig } from '@/lib/site-config'
import { MenuFlipbook } from '@/components/menu-flipbook'

function getLowestNumericPrice(item: DigitalMenuItem): number | null {
  const source = item.price ?? item.priceLabel
  if (!source) return null
  const match = source.match(/\d+/)
  return match ? Number(match[0]) : null
}

function formatPriceDisplay(item: DigitalMenuItem): string {
  if (item.pricePending) return 'Ask at café'
  if (item.priceLabel) return item.priceLabel
  if (!item.price) return 'Ask at café'
  if (item.price.includes('/')) {
    const parts = item.price.split('/')
    return `₹${parts[0].trim()} / ₹${parts[1].trim()}`
  }
  return `₹${item.price}`
}

export function MenuBrowser() {
  const searchParams = useSearchParams()
  const urlCategory = searchParams.get('category') ?? 'all'

  const [selectedCategory, setSelectedCategory] = useState<string>(urlCategory)
  const [query, setQuery] = useState('')
  const [underHundred, setUnderHundred] = useState(false)
  const [bookOpenKey, setBookOpenKey] = useState(0)
  const bookSectionRef = useRef<HTMLElement>(null)
  const menuTopRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const hasMatch = digitalMenuCategories.some((cat) => cat.id === urlCategory)
    setSelectedCategory(hasMatch ? urlCategory : 'all')
  }, [urlCategory])

  const filteredCategories = useMemo(() => {
    const trimmed = query.trim().toLowerCase()

    return digitalMenuCategories
      .filter((cat) => selectedCategory === 'all' || cat.id === selectedCategory)
      .map((cat) => {
        const items = cat.items.filter((item) => {
          if (!item.available) return false
          if (underHundred) {
            const num = getLowestNumericPrice(item)
            if (num === null || num > 100) return false
          }
          if (!trimmed) return true
          return (
            item.name.toLowerCase().includes(trimmed) ||
            (item.description?.toLowerCase().includes(trimmed) ?? false) ||
            cat.title.toLowerCase().includes(trimmed) ||
            cat.group.toLowerCase().includes(trimmed)
          )
        })
        return { ...cat, items }
      })
      .filter((cat) => cat.items.length > 0)
  }, [query, selectedCategory, underHundred])

  const totalVisibleItems = useMemo(
    () => filteredCategories.reduce((sum, cat) => sum + cat.items.length, 0),
    [filteredCategories],
  )

  const openMenuBook = () => {
    setBookOpenKey((k) => k + 1)
    bookSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <div className="digital-menu-shell" ref={menuTopRef} id="digital-menu">
        <div className="digital-menu-toolbar">
          <div className="digital-menu-search-wrap">
            <label htmlFor="menu-search-input" className="sr-only">
              Search menu items
            </label>
            <Search aria-hidden="true" className="digital-menu-search-icon" />
            <input
              id="menu-search-input"
              type="search"
              className="digital-menu-search"
              placeholder="Search chai, samosa, sandwich, shake..."
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            {query && (
              <button
                type="button"
                className="digital-menu-clear"
                onClick={() => setQuery('')}
                aria-label="Clear search"
              >
                <X aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="digital-menu-utility-actions">
            <button
              type="button"
              className={`filter-chip${underHundred ? ' is-active' : ''}`}
              aria-pressed={underHundred}
              onClick={() => setUnderHundred((prev) => !prev)}
            >
              Under ₹100
            </button>
            <button type="button" className="button button-outline menu-utility-btn" onClick={openMenuBook}>
              <BookOpen aria-hidden="true" /> Interactive menu book
            </button>
            <a
              className="button button-primary menu-utility-btn"
              href={siteConfig.links.pdfMenu}
              download="Tapriwala-Peelamedu-Menu.pdf"
            >
              <Download aria-hidden="true" /> Download PDF menu
            </a>
          </div>
        </div>

        <div className="menu-category-pills" role="tablist" aria-label="Menu categories">
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            className={`filter-chip${selectedCategory === 'all' ? ' is-active' : ''}`}
            onClick={() => setSelectedCategory('all')}
          >
            All categories ({digitalMenuCategories.length})
          </button>
          {digitalMenuCategories.map((cat) => (
            <button
              type="button"
              role="tab"
              key={cat.id}
              aria-selected={selectedCategory === cat.id}
              className={`filter-chip${selectedCategory === cat.id ? ' is-active' : ''}`}
              onClick={() => setSelectedCategory(cat.id)}
            >
              {cat.title}
            </button>
          ))}
        </div>

        <div className="digital-menu-status" aria-live="polite">
          <span>
            Showing <strong>{totalVisibleItems}</strong> verified menu{' '}
            {totalVisibleItems === 1 ? 'item' : 'items'}
            {selectedCategory !== 'all' ? ' in selected category' : ''}
            {underHundred ? ' under ₹100' : ''}
            {query.trim() ? ` matching “${query.trim()}”` : ''}.
          </span>
          {(selectedCategory !== 'all' || query || underHundred) && (
            <button
              type="button"
              className="digital-menu-reset"
              onClick={() => {
                setSelectedCategory('all')
                setQuery('')
                setUnderHundred(false)
              }}
            >
              Reset filters
            </button>
          )}
        </div>

        {filteredCategories.length === 0 ? (
          <div className="digital-menu-empty">
            <p>No menu items matched your search or filter.</p>
            <button
              type="button"
              className="button button-outline"
              onClick={() => {
                setSelectedCategory('all')
                setQuery('')
                setUnderHundred(false)
              }}
            >
              Show full menu
            </button>
          </div>
        ) : (
          <div className="digital-menu-sections">
            {filteredCategories.map((category) => (
              <section
                className="digital-category-block"
                key={category.id}
                id={`cat-${category.id}`}
                aria-labelledby={`heading-${category.id}`}
              >
                <div className="digital-category-header">
                  <div className="digital-category-thumb">
                    <Image
                      src={category.image}
                      alt={category.imageAlt}
                      fill
                      sizes="(max-width: 720px) 84px, 110px"
                    />
                  </div>
                  <div className="digital-category-meta">
                    <span className="digital-category-group">{category.group}</span>
                    <h2 id={`heading-${category.id}`}>{category.title}</h2>
                    <p>{category.description}</p>
                    {category.addOnsNote && <p className="digital-category-addons">{category.addOnsNote}</p>}
                  </div>
                  <span className="digital-category-count">
                    {category.items.length} {category.items.length === 1 ? 'item' : 'items'}
                  </span>
                </div>

                <ul className="digital-items-grid">
                  {category.items.map((item) => (
                    <li className="digital-item-card" key={item.id}>
                      <div className="digital-item-main">
                        <div className="digital-item-title-row">
                          {item.isVeg && (
                            <span className="veg-mark" title="Vegetarian" aria-label="Vegetarian">
                              <span aria-hidden="true" />
                            </span>
                          )}
                          <h3>{item.name}</h3>
                        </div>
                        {item.description && <p className="digital-item-desc">{item.description}</p>}
                      </div>
                      <span
                        className={`digital-item-price${item.pricePending ? ' is-pending' : ''}`}
                      >
                        {formatPriceDisplay(item)}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}

        <aside className="menu-kitchen-highlights" aria-labelledby="kitchen-highlights-title">
          <div className="menu-kitchen-highlights-head">
            <div>
              <p className="eyebrow">
                <Sparkles aria-hidden="true" /> Also from our Peelamedu kitchen
              </p>
              <h2 id="kitchen-highlights-title">Featured Dishes &amp; Dine-In Links</h2>
            </div>
            <p>
              Freshly photographed dishes available at Tapriwala Peelamedu. Ask at the counter for today&apos;s availability and pricing, or reserve a table via our verified partners.
            </p>
          </div>
          <div className="menu-kitchen-photo-grid">
            {menuOwnerConfirmationConfig.photographedDishesPendingPricing.map((dish) => (
              <figure className="menu-kitchen-dish" key={dish.name}>
                <div className="menu-kitchen-dish-img">
                  <Image src={dish.image} alt={dish.name} fill sizes="(max-width: 640px) 44vw, 18vw" />
                </div>
                <figcaption>
                  <strong>{dish.name}</strong>
                  <span>Ask at café for price</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="menu-order-partners">
            <span className="menu-order-label">Table bookings &amp; verified café listings:</span>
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
            </div>
          </div>
        </aside>
      </div>

      <section
        className="menu-book-wrapper"
        id="menu-book-section"
        ref={bookSectionRef}
        aria-labelledby="menu-book-heading"
      >
        <div className="menu-offers-heading">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-line" /> Printed edition
            </p>
            <h2 id="menu-book-heading">Interactive Menu Book</h2>
          </div>
          <p>Prefer flipping through the café&apos;s printed menu? Open the book below and turn the pages.</p>
        </div>
        <MenuFlipbook
          key={`${urlCategory}-${bookOpenKey}`}
          initialCategory={urlCategory !== 'all' ? urlCategory : undefined}
          autoOpenKey={bookOpenKey}
        />
      </section>
    </>
  )
}
