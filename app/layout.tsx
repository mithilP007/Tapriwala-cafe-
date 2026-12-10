import { Analytics } from '@vercel/analytics/next'
import { Caveat, DM_Sans, Playfair_Display } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import { MobileActionBar } from '@/components/mobile-action-bar'
import { siteConfig } from '@/lib/site-config'
import './globals.css'

const display = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair', display: 'swap' })
const sans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans', display: 'swap' })
const script = Caveat({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-caveat', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: 'Tapriwala | The Contemporary Tea Cafe in Peelamedu, Coimbatore',
    template: '%s',
  },
  description:
    'Discover Tapriwala in Peelamedu, Coimbatore — enjoy specialty tea, delicious snacks, sandwiches, chaat, refreshing drinks and a welcoming cafe atmosphere.',
  applicationName: 'Tapriwala',
  keywords: ['Tapriwala', 'Tapriwala Peelamedu', 'tea cafe Coimbatore', 'chai Peelamedu', 'snacks chaat Coimbatore'],
  openGraph: {
    title: 'Tapriwala | The Contemporary Tea Cafe',
    description: 'Good food. Great chai. Always. Find Tapriwala in Peelamedu, Coimbatore.',
    type: 'website',
    locale: 'en_IN',
    siteName: siteConfig.fullBusinessName,
  },
  icons: { icon: '/tapriwala-logo.png', apple: '/apple-icon.png' },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#F8E4D0',
  viewportFit: 'cover',
}

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'CafeOrCoffeeShop',
  name: siteConfig.fullBusinessName,
  url: siteConfig.siteUrl,
  telephone: siteConfig.contact.phoneFormatted,
  priceRange: '₹200–₹400',
  servesCuisine: ['Tea', 'Chai', 'Indian Snacks', 'Chaat', 'Sandwiches'],
  hasMenu: `${siteConfig.siteUrl}/menu`,
  sameAs: [siteConfig.links.instagram],
  image: [
    `${siteConfig.siteUrl}/tapriwala-exterior.webp`,
    `${siteConfig.siteUrl}/tapriwala-interior.webp`,
    `${siteConfig.siteUrl}/tapriwala-chai-hero.webp`,
  ],
  address: {
    '@type': 'PostalAddress',
    streetAddress: siteConfig.address.street,
    addressLocality: siteConfig.address.city,
    addressRegion: siteConfig.address.state,
    postalCode: siteConfig.address.postalCode,
    addressCountry: siteConfig.address.country,
  },
  openingHoursSpecification: siteConfig.hours.schemaDays.map((dayOfWeek) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: `https://schema.org/${dayOfWeek}`,
    opens: siteConfig.hours.opens24h,
    closes: siteConfig.hours.closes24h,
  })),
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="bg-background" data-scroll-behavior="smooth">
      <body className={`${display.variable} ${sans.variable} ${script.variable} font-sans antialiased`}>
        {children}
        <MobileActionBar />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
          }}
        />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
