import type { Metadata } from 'next'
import { LandingPageIntro } from '@/components/landing-page-intro'
import { VisitInformation } from '@/components/visit-information'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

export const metadata: Metadata = { title: 'Visit Us | Tapriwala Peelamedu', description: 'Find Tapriwala in Peelamedu, Coimbatore. See our address, opening hours, phone number and directions.' }

export default function VisitUsPage() {
  return <><SiteHeader /><main className="interior-page">
    <LandingPageIntro eyebrow="Find your way to us" title={<>Your Next Chai Break<br />Starts <em>Here.</em></>} description="Tapriwala – The Contemporary Tea Cafe. We are in Peelamedu, Coimbatore. Come by for a freshly brewed cup and stay awhile." />
    <section className="visit visit-page section-shell"><VisitInformation /></section>
  </main><SiteFooter /></>
}
