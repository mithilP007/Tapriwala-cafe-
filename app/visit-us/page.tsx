import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { LandingPageIntro } from '@/components/landing-page-intro'
import { VisitInformation } from '@/components/visit-information'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { siteConfig } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Visit Us | Tapriwala Peelamedu, Coimbatore',
  description: `Visit ${siteConfig.fullBusinessName} at ${siteConfig.address.shortLine}, Coimbatore. Check opening hours (${siteConfig.hours.summary}), phone number and Google Maps directions.`,
  alternates: { canonical: '/visit-us' },
  openGraph: {
    title: 'Visit Us | Tapriwala Peelamedu',
    description: `${siteConfig.address.full} · ${siteConfig.hours.summary}`,
    url: '/visit-us',
    type: 'website',
    locale: 'en_IN',
  },
}

export default function VisitUsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="interior-page">
        <LandingPageIntro
          eyebrow="Find your way to us"
          title={
            <>
              Your Next Chai Break<br />
              Starts <em>Here.</em>
            </>
          }
          description={`${siteConfig.fullBusinessName} is located on Sowripalayam Road in Peelamedu, Coimbatore. Come by for a freshly brewed cup and stay awhile.`}
        />
        <section className="visit visit-page section-shell" aria-label="Tapriwala Peelamedu location and contact details">
          <VisitInformation />
          <div className="visit-next-strip">
            <p>Planning your order before arriving?</p>
            <div className="cta-links-row">
              <Link className="button button-primary" href="/menu">
                Explore full menu <ArrowRight aria-hidden="true" />
              </Link>
              <Link className="text-link" href="/ambience">
                See café ambience <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
