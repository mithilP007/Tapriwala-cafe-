import { Analytics } from '@vercel/analytics/next'
import { Caveat, DM_Sans, Playfair_Display } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const display = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair', display: 'swap' })
const sans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans', display: 'swap' })
const script = Caveat({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-caveat', display: 'swap' })

export const metadata: Metadata = {
  title: 'Tapriwala | The Contemporary Tea Cafe in Peelamedu, Coimbatore',
  description: 'Discover Tapriwala in Peelamedu, Coimbatore — enjoy specialty tea, delicious snacks, sandwiches, chaat, refreshing drinks and a welcoming cafe atmosphere.',
  applicationName: 'Tapriwala',
  keywords: ['Tapriwala', 'tea cafe', 'Peelamedu', 'Coimbatore', 'chai'],
  openGraph: {
    title: 'Tapriwala | The Contemporary Tea Cafe',
    description: 'Good food. Great chai. Always. Find Tapriwala in Peelamedu, Coimbatore.',
    type: 'website',
    locale: 'en_IN',
  },
  icons: { icon: '/tapriwala-logo.png', apple: '/tapriwala-logo.png' },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#F8E4D0',
}

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'CafeOrCoffeeShop',
  name: 'Tapriwala — The Contemporary Tea Cafe',
  telephone: '+91 80985 11777',
  priceRange: '₹200–₹400',
  servesCuisine: ['Tea', 'Indian snacks'],
  address: {
    '@type': 'PostalAddress',
    streetAddress: '415, Sowripalayam Road, Peelamedu, Thirumagal Nagar, Masakalipalayam, Puthur',
    addressLocality: 'Coimbatore',
    addressRegion: 'Tamil Nadu',
    postalCode: '641004',
    addressCountry: 'IN',
  },
  openingHoursSpecification: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((dayOfWeek) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: `https://schema.org/${dayOfWeek}`,
    opens: '12:00',
    closes: '22:00',
  })),
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="bg-background" data-scroll-behavior="smooth">
      <body className={`${display.variable} ${sans.variable} ${script.variable} font-sans antialiased`}>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
