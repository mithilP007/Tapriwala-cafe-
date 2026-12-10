import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Armchair, Columns3, Flame, Lamp, Leaf, Sparkles } from 'lucide-react'
import { LandingPageIntro } from '@/components/landing-page-intro'
import { ChaiSteamScene } from '@/components/chai-steam-scene'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

export const metadata: Metadata = {
  title: 'Café Ambience | Tapriwala',
  description:
    'Take a look inside Tapriwala in Peelamedu, Coimbatore and experience our interactive 3D freshly brewed chai moment.',
}

const spaces = [
  {
    src: '/tapriwala-interior.png',
    alt: 'Tapriwala interior with arched windows, white textured walls, timber tables and black chairs',
    caption: 'Arched windows, textured white walls and warm timber seating',
    className: 'ambience-photo ambience-photo-feature',
  },
  {
    src: '/tapriwala-arch-corner.jpg',
    alt: 'Sunlit arched steel window beside a vintage bicycle planter stand and tall arched shelf inside Tapriwala',
    caption: 'Sunlit arched window nook & indoor greenery corner',
    className: 'ambience-photo ambience-photo-portrait',
  },
  {
    src: '/tapriwala-entrance.jpg',
    alt: 'Tapriwala brick-framed doorway under an ornate wrought-iron canopy with glowing Tapriwala sign inside',
    caption: 'Brick doorway, wrought-iron canopy & warm glowing welcome',
    className: 'ambience-photo ambience-photo-portrait',
  },
  {
    src: '/tapriwala-exterior.png',
    alt: 'Tapriwala exterior with brick-framed arches and welcoming outdoor seating in Peelamedu',
    caption: 'A warm welcome from the Peelamedu streetfront',
    className: 'ambience-photo',
  },
  {
    src: '/tapriwala-table.png',
    alt: 'Chai and cafe favourites served on a rich wooden table',
    caption: 'Your chai break, served at the table',
    className: 'ambience-photo',
  },
]

const architecturalDetails = [
  {
    icon: Columns3,
    title: 'Arched windows',
    detail: 'Tall brick-and-iron arched windows bring daylight across the room and frame the café exterior.',
  },
  {
    icon: Sparkles,
    title: 'White textured walls',
    detail: 'Hand-finished plastered walls painted crisp white reflect warm lantern light and greenery.',
  },
  {
    icon: Armchair,
    title: 'Timber tables & chairs',
    detail: 'Solid wood tabletops paired with black cross-back café chairs give groups and solo guests room to settle in.',
  },
  {
    icon: Lamp,
    title: 'Warm evening glow',
    detail: 'Exposed dark ceiling beams and warm sconces create an easygoing mood from noon through night.',
  },
]

const teaNotes = [
  {
    icon: Flame,
    title: 'Freshly brewed pour',
    description: 'Slow-simmered masala chai poured warm into a classic fluted cutting glass.',
  },
  {
    icon: Sparkles,
    title: 'Rising aromatic steam',
    description: 'Watch natural steam rise and dissipate while you orbit around the cup.',
  },
  {
    icon: Leaf,
    title: 'Whole spices & leaves',
    description: 'Green cardamom, cinnamon bark and fresh tea leaves give every cup its depth.',
  },
]

export default function AmbiencePage() {
  return (
    <>
      <SiteHeader />
      <main className="interior-page">
        <LandingPageIntro
          eyebrow="Take a look around"
          title={
            <>
              A Place to<br />
              <em>Unwind.</em>
            </>
          }
          description="Arched windows, white textured walls, warm wood tables and inviting seating. Step inside the actual Tapriwala café in Peelamedu."
        />

        <section className="ambience-editorial section-shell" aria-label="Tapriwala café photographs">
          {spaces.map((space) => (
            <figure className={space.className} key={space.src}>
              <div className="ambience-photo-media">
                <Image src={space.src} alt={space.alt} fill sizes="(max-width: 760px) 92vw, 48vw" />
              </div>
              <figcaption>{space.caption}</figcaption>
            </figure>
          ))}
        </section>

        <section className="ambience-details section-shell" aria-labelledby="ambience-details-title">
          <div className="ambience-details-head">
            <p className="eyebrow">
              <span className="eyebrow-line" /> Architectural details
            </p>
            <h2 id="ambience-details-title">
              Crafted for <em>Easy Conversations.</em>
            </h2>
          </div>
          <div className="ambience-details-grid">
            {architecturalDetails.map((item) => {
              const Icon = item.icon
              return (
                <article className="story-value" key={item.title}>
                  <Icon aria-hidden="true" className="story-value-icon" />
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </article>
              )
            })}
          </div>
        </section>

        <section className="ambience-note section-shell">
          <h2>
            A familiar cup.<br />
            <em>A fresh little moment.</em>
          </h2>
          <p>Find a place to relax, sip and enjoy your chai break.</p>
          <div className="cta-links-row">
            <Link className="button button-primary" href="/visit-us">
              Plan your visit <ArrowRight aria-hidden="true" />
            </Link>
            <Link className="text-link" href="/gallery">
              Explore photographs <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section
          className="tea-experience-scene section-shell ambience-tea-bottom"
          id="tea-experience"
          aria-label="Interactive 3D chai scene"
        >
          <div className="tea-scene-frame">
            <ChaiSteamScene />
            <span className="tea-scene-caption">A little warmth, in every cup.</span>
          </div>
          <div className="tea-scene-note">
            <p className="eyebrow">
              <Sparkles aria-hidden="true" /> Interactive 3D chai moment
            </p>
            <h2>
              Made for<br />
              the <em>pause.</em>
            </h2>
            <p>
              Drag to explore the pouring teapot, fluted chai glass, floating spices and rising steam — then settle in for your own chai break.
            </p>
            <p className="tea-scene-hint">Drag to rotate · Pause or reset camera anytime</p>
            <Link className="text-link" href="/menu">
              Find your favourite <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section className="tea-notes-grid section-shell" aria-label="Craft behind the cup">
          {teaNotes.map((note) => {
            const Icon = note.icon
            return (
              <article className="story-value" key={note.title}>
                <Icon aria-hidden="true" className="tea-note-icon" />
                <h3>{note.title}</h3>
                <p>{note.description}</p>
              </article>
            )
          })}
        </section>

        <section className="tea-ritual section-shell">
          <div>
            <Leaf aria-hidden="true" />
            <h2>
              Familiar flavours.<br />
              <em>Freshly brewed.</em>
            </h2>
          </div>
          <p>
            Explore specialty chai and hot beverages from the Tapriwala menu, alongside snacks made for sharing.
          </p>
          <Link className="button button-primary" href="/menu">
            Browse the menu <ArrowRight aria-hidden="true" />
          </Link>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
