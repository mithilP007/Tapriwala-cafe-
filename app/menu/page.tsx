import type { Metadata } from 'next'
import Link from 'next/link'
import { Suspense } from 'react'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { MenuBrowser } from '@/components/menu-browser'
import { MenuOffers } from '@/components/menu-offers'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

export const metadata: Metadata = {
  title: 'Menu & Prices | Tapriwala Peelamedu',
  description:
    'Browse Tapriwala Peelamedu’s full digital menu with verified prices — specialty chai, vada pav, snacks, chaat, grilled sandwiches, wraps, coolers, milkshakes, rice bowls and desserts.',
  alternates: { canonical: '/menu' },
  openGraph: {
    title: 'Menu & Prices | Tapriwala Peelamedu',
    description: 'Explore specialty chai, snacks, chaat, sandwiches, coolers, milkshakes and rice bowls at Tapriwala Peelamedu.',
    url: '/menu',
    type: 'website',
    locale: 'en_IN',
  },
}

export default function MenuPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <section className="menu-page section-shell">
          <Link className="back-link" href="/">
            <ArrowLeft aria-hidden="true" /> Back to Tapriwala
          </Link>
          <p className="eyebrow">
            <span className="eyebrow-line" /> The Tapriwala menu
          </p>
          <div className="menu-page-heading">
            <h1 className="font-serif">
              A World of<br />
              <em>Flavours.</em>
            </h1>
            <p>
              Search our complete Peelamedu digital menu, filter by category or budget, download the PDF menu, or flip through our interactive menu book.
            </p>
          </div>

          <Suspense fallback={<div className="digital-menu-loading">Loading Tapriwala menu…</div>}>
            <MenuBrowser />
          </Suspense>

          <section className="menu-offers-section" aria-labelledby="other-offers-title">
            <div className="menu-offers-heading">
              <div>
                <p className="eyebrow">
                  <span className="eyebrow-line" /> Special additions
                </p>
                <h2 id="other-offers-title">Other Offers &amp; Combos</h2>
              </div>
              <p>Freshly added rice bowls and hearty meal combos — click any poster to view full size.</p>
            </div>
            <MenuOffers />
          </section>

          <div className="menu-visit">
            <p>Ready for a little break?</p>
            <Link href="/visit-us">
              Find us in Peelamedu <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
