import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { MenuFlipbook } from '@/components/menu-flipbook'
import { MenuOffers } from '@/components/menu-offers'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

export const metadata: Metadata = {
  title: 'Explore the Menu | Tapriwala Peelamedu',
  description:
    'Browse Tapriwala’s tea, snacks, chaat, sandwiches, coolers, milkshakes, rice bowls and meal combos in Peelamedu, Coimbatore.',
}

type MenuPageProps = { searchParams: Promise<{ category?: string }> }

export default async function MenuPage({ searchParams }: MenuPageProps) {
  const params = await searchParams

  return (
    <>
      <SiteHeader />
      <main>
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
            <p>Turn through the Tapriwala menu book for tea, snacks and good times.</p>
          </div>

          <MenuFlipbook key={params.category ?? 'menu-cover'} initialCategory={params.category} />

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
