import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, ArrowUpRight, Coffee, MapPin, Sparkles, UtensilsCrossed } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { HeroProductImage } from '@/components/hero-product-image'
import { CustomerReviews } from '@/components/customer-reviews'
import { BotanicalCornerLeaves, OrganicWaveDivider, TeaLeafMark } from '@/components/botanical-accents'

const signatureFlavours = [
  {
    href: '/menu?category=tea-time-snacks',
    title: 'Pav Bhaji',
    category: 'Tea Time Snacks',
    image: '/dish-pav-bhaji.jpg',
    alt: 'Grilled buttered pav served with spiced masala bhaji, chopped onions and fresh lime',
  },
  {
    href: '/menu?category=tea-time-snacks',
    title: 'Sabudana Vada',
    category: 'Tea Time Snacks',
    image: '/dish-sabudana-vada.jpg',
    alt: 'Crispy golden sabudana vadas served with creamy curd dip and green mint chutney',
  },
  {
    href: '/menu?category=tapriwala-special-sandwiches',
    title: 'Pasta Grilled Sandwich',
    category: 'Special Sandwiches',
    image: '/dish-pasta-sandwich.jpg',
    alt: 'Crispy grilled sandwich stuffed with penne pasta, green chutney and melted cheese',
  },
  {
    href: '/menu?category=chaat',
    title: 'Raj Kachori',
    category: 'Chaat',
    image: '/dish-raj-kachori.jpg',
    alt: 'Crispy Raj Kachori chaat topped with dahi, chutneys, sev, beetroot and coriander',
  },
  {
    href: '/menu',
    title: 'Paneer Pepper Pizza',
    category: 'Café Bites',
    image: '/dish-paneer-pizza.jpg',
    alt: 'Freshly baked pizza topped with paneer cubes, bell peppers, jalapeños and mozzarella',
  },
  {
    href: '/menu?category=desserts',
    title: 'Chocolate Tub Cake',
    category: 'Desserts',
    image: '/dish-chocolate-tub.jpg',
    alt: 'Layered chocolate dessert tub topped with cream swirls and chocolate shavings',
  },
] as const

const highlights = [
  {
    icon: Coffee,
    title: 'Freshly Brewed Tea',
    text: 'Cutting chai, cardamom infusions and comforting hot cups steeped fresh to order.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Snacks Made to Share',
    text: 'Warm samosas, grilled sandwiches, tangy chaat and rolls built around your chai break.',
  },
  {
    icon: Sparkles,
    title: 'Warm Café Vibes',
    text: 'Sunlit brick arches, textured white walls and solid timber tables in Peelamedu.',
  },
] as const

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero section-shell" id="home" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-line" /> The contemporary tea cafe
            </p>
            <h1 id="hero-title" className="font-serif">
              A Little Tapri.
              <br />
              A Lot of <em>Flavour.</em>
            </h1>
            <p className="hero-description">
              Your favourite chai breaks, freshly brewed and served with something delicious.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/menu">
                Explore the menu <ArrowRight aria-hidden="true" />
              </Link>
              <Link className="text-link" href="/visit-us">
                Find us in Peelamedu <ArrowUpRight aria-hidden="true" />
              </Link>
            </div>
            <p className="hero-signoff">Good food. Great chai. Always.</p>
            <span className="hero-location">
              <MapPin aria-hidden="true" /> Peelamedu, Coimbatore
            </span>
          </div>
          <div className="hero-visual">
            <HeroProductImage />
            <div className="brew-stamp" aria-label="Freshly brewed">
              <span>Freshly</span>
              <strong>brewed</strong>
            </div>
            <div className="hero-caption">
              <span>Freshly brewed</span>
              <span>Made for your chai break</span>
            </div>
          </div>
        </section>

        <section className="photo-strip section-shell" aria-label="A glimpse of Tapriwala">
          <figure>
            <Image
              src="/tapriwala-exterior.png"
              alt="Tapriwala cafe exterior in Peelamedu"
              fill
              sizes="(max-width: 640px) 80vw, 32vw"
              priority
            />
            <figcaption>At home in Peelamedu</figcaption>
          </figure>
          <figure>
            <Image
              src="/tapriwala-interior.png"
              alt="Tapriwala cafe interior with arched windows and timber tables"
              fill
              sizes="(max-width: 640px) 80vw, 32vw"
            />
            <figcaption>A seat saved for you</figcaption>
          </figure>
          <figure>
            <Image
              src="/tapriwala-table.png"
              alt="Chai and cafe dishes arranged on a wooden table"
              fill
              sizes="(max-width: 640px) 80vw, 32vw"
            />
            <figcaption>Something good to go with chai</figcaption>
          </figure>
        </section>

        <section className="chai-break section-shell" aria-labelledby="chai-break-title">
          <span className="ornament-line" aria-hidden="true" />
          <TeaLeafMark className="chai-break-leaf" />
          <h2 id="chai-break-title">The Art of a Good Chai Break</h2>
          <TeaLeafMark className="chai-break-leaf" flip />
          <span className="ornament-line" aria-hidden="true" />
        </section>

        <div className="home-intro-band">
          <OrganicWaveDivider fill="#FFF5E9" />
          <section className="home-brand-intro section-shell" aria-labelledby="home-intro-title">
            <BotanicalCornerLeaves className="intro-botanical-left" />
            <div className="home-brand-intro-copy">
              <p className="eyebrow">
                <span className="eyebrow-line" /> About Tapriwala
              </p>
              <h2 id="home-intro-title">
                More Than Just <em>Tea.</em>
              </h2>
              <p>
                A contemporary tea café in Peelamedu bringing together traditional chai culture, flavourful snacks and a warm place to slow down.
              </p>
            </div>
            <div className="home-brand-intro-actions">
              <span className="script-note">A new chapter in our chai journey.</span>
              <Link className="button button-outline" href="/our-story">
                About Tapriwala <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </section>
          <OrganicWaveDivider flip fill="#FFF5E9" />
        </div>

        <section className="home-flavours section-shell" aria-labelledby="flavours-heading">
          <div className="home-flavours-head">
            <p className="eyebrow">
              <span className="eyebrow-line" /> Fresh from the kitchen <span className="eyebrow-line" />
            </p>
            <h2 id="flavours-heading">
              Sip. Snack. <em>Smile.</em>
            </h2>
            <p>From classic masala chai to savoury tea-time bites — made for every kind of break.</p>
          </div>
          <div className="home-flavours-grid">
            {signatureFlavours.map((item) => (
              <Link className="flavour-pill-card" href={item.href} key={item.title}>
                <span className="flavour-pill-thumb">
                  <Image src={item.image} alt={item.alt} fill sizes="(max-width: 640px) 44vw, 18vw" />
                </span>
                <span className="flavour-pill-tag">{item.category}</span>
                <span className="flavour-pill-title">{item.title}</span>
              </Link>
            ))}
          </div>
          <div className="home-flavours-cta">
            <Link className="button button-primary" href="/menu">
              View full menu <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section className="home-mood section-shell" aria-labelledby="home-mood-title">
          <div className="home-mood-copy">
            <p className="eyebrow">
              <span className="eyebrow-line" /> Inside Peelamedu
            </p>
            <h2 id="home-mood-title">
              Cozy Vibes,<br />
              Great <em>Conversations.</em>
            </h2>
            <p>
              Step through the brick archway into sunlit corners, warm wood tables and an unhurried neighbourhood café mood.
            </p>
            <div className="home-mood-actions">
              <Link className="button button-outline" href="/ambience">
                Explore ambience <ArrowRight aria-hidden="true" />
              </Link>
              <Link className="text-link" href="/gallery">
                See café photos <ArrowUpRight aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="home-mood-collage">
            <div className="mood-polaroid mood-polaroid-left">
              <div className="mood-polaroid-media">
                <Image
                  src="/tapriwala-arch-corner.jpg"
                  alt="Sunlit arched window and greenery corner inside Tapriwala"
                  fill
                  sizes="(max-width: 720px) 70vw, 24vw"
                />
              </div>
              <span>Sunlit arched windows</span>
            </div>
            <div className="mood-polaroid mood-polaroid-right">
              <div className="mood-polaroid-media">
                <Image
                  src="/tapriwala-entrance.jpg"
                  alt="Tapriwala brick-framed doorway and wrought-iron canopy"
                  fill
                  sizes="(max-width: 720px) 70vw, 24vw"
                />
              </div>
              <span>Welcome at the door</span>
            </div>
            <aside className="mood-chalkboard" aria-label="Tapriwala café motto">
              <div className="mood-chalkboard-inner">
                <span>Good Food</span>
                <span>Good Tea</span>
                <span>Great Mood</span>
              </div>
            </aside>
          </div>
        </section>

        <section className="home-pillars section-shell" aria-label="Tapriwala highlights">
          {highlights.map((pillar) => {
            const Icon = pillar.icon
            return (
              <article className="home-pillar-card" key={pillar.title}>
                <span className="home-pillar-icon" aria-hidden="true">
                  <Icon />
                </span>
                <h3>{pillar.title}</h3>
                <p>{pillar.text}</p>
              </article>
            )
          })}
        </section>

        <CustomerReviews />

        <section className="home-visit-cta section-shell" aria-labelledby="home-visit-title">
          <div className="home-visit-card">
            <div>
              <p className="eyebrow">
                <MapPin aria-hidden="true" /> Peelamedu, Coimbatore
              </p>
              <h2 id="home-visit-title">
                Your Next Chai Break Starts <em>Here.</em>
              </h2>
              <p className="home-visit-summary">
                415, Sowripalayam Road, Peelamedu · Open Tue – Sun, 12 PM – 10 PM
              </p>
            </div>
            <div className="home-visit-actions">
              <Link className="button button-primary" href="/visit-us">
                Plan your visit <ArrowUpRight aria-hidden="true" />
              </Link>
              <Link className="text-link" href="/menu">
                Open the menu book <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
