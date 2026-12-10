import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Coffee, Sparkles, UtensilsCrossed } from 'lucide-react'
import { LandingPageIntro } from '@/components/landing-page-intro'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { BotanicalCornerLeaves } from '@/components/botanical-accents'

export const metadata: Metadata = {
  title: 'Our Story | Tapriwala Peelamedu',
  description: 'Discover the story and personality of Tapriwala — a contemporary Indian tea café in Peelamedu, Coimbatore.',
  alternates: { canonical: '/our-story' },
  openGraph: {
    title: 'Our Story | Tapriwala Peelamedu',
    description: 'Traditional tapri warmth meets contemporary Peelamedu café culture.',
    url: '/our-story',
    type: 'website',
    locale: 'en_IN',
    images: [{ url: '/tapriwala-exterior.webp', alt: 'Tapriwala Peelamedu exterior' }],
  },
}

const values = [
  {
    icon: Coffee,
    title: 'Specialty tea',
    text: 'Freshly brewed masala chai, ginger infusions and warm cups made for a proper pause.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Flavourful snacks',
    text: 'Crisp tea-time snacks, sandwiches, chaat and comforting bites made to share over conversation.',
  },
  {
    icon: Sparkles,
    title: 'Warm ambience',
    text: 'Arched windows, textured white walls and solid timber tables in the heart of Peelamedu.',
  },
]

export default function OurStoryPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="interior-page">
        <LandingPageIntro
          eyebrow="About Tapriwala"
          title={
            <>
              More Than<br />
              Just <em>Tea.</em>
            </>
          }
          description="A contemporary tea café where traditional tapri warmth meets modern Peelamedu café culture. Enjoy specialty tea, flavourful snacks and a welcoming place to unwind."
        />

        <section className="story-detail section-shell">
          <figure className="story-detail-photo">
            <Image
              src="/tapriwala-exterior.webp"
              alt="The welcoming Tapriwala café exterior in Peelamedu with brick arches and outdoor seating"
              fill
              sizes="(max-width: 760px) 92vw, 54vw"
              priority
            />
            <figcaption>A familiar welcome in Peelamedu</figcaption>
          </figure>
          <div className="story-detail-copy">
            <p className="eyebrow">The Tapriwala identity</p>
            <h2>
              Good food.<br />
              Great chai.<br />
              <em>Always.</em>
            </h2>
            <p>
              Tapriwala celebrates the everyday ritual of the Indian chai break — elevating the familiar roadside tapri into a sunlit, welcoming contemporary tea café.
            </p>
            <p>
              From your first glass of freshly brewed chai to unhurried evenings with friends, every detail is crafted around comfort, conversation and flavour.
            </p>
            <p className="script-note story-script">A new chapter in our chai journey.</p>
            <Link className="button button-primary" href="/menu">
              Explore the menu <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section className="story-interior-spread section-shell" aria-label="Inside the café and at the table">
          <figure className="story-spread-card">
            <div className="story-spread-image">
              <Image
                src="/tapriwala-interior.webp"
                alt="Tapriwala interior dining room with arched windows and timber tables"
                fill
                sizes="(max-width: 760px) 92vw, 44vw"
              />
            </div>
            <figcaption>Room to linger by the arched windows inside our Peelamedu café.</figcaption>
          </figure>
          <figure className="story-spread-card">
            <div className="story-spread-image">
              <Image
                src="/tapriwala-table.webp"
                alt="Fluted glass of chai served alongside snacks on a wooden table"
                fill
                sizes="(max-width: 760px) 92vw, 44vw"
              />
            </div>
            <figcaption>Freshly brewed chai paired with warm, comforting café favourites.</figcaption>
          </figure>
        </section>

        <section className="story-value-section section-shell" aria-label="What defines Tapriwala">
          {values.map((value, index) => {
            const Icon = value.icon
            return (
              <article className="story-value" key={value.title}>
                <div className="story-value-head">
                  <span className="feature-mark">{String(index + 1).padStart(2, '0')}</span>
                  <Icon aria-hidden="true" className="story-value-icon" />
                </div>
                <h2>{value.title}</h2>
                <p>{value.text}</p>
              </article>
            )
          })}
        </section>

        <section className="page-end-cta section-shell">
          <BotanicalCornerLeaves className="cta-botanical" />
          <p className="eyebrow">Come by for a chai break</p>
          <h2>
            A good cup is<br />
            <em>waiting for you.</em>
          </h2>
          <div className="cta-links-row">
            <Link className="button button-primary" href="/visit-us">
              Find us in Peelamedu <ArrowUpRight aria-hidden="true" />
            </Link>
            <Link className="text-link" href="/ambience">
              Step inside the café <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
