import { siteConfig } from '@/lib/site-config'

export type InstagramHighlight = {
  id: string
  image: string
  alt: string
  label: string
  /** Optional permalink to the specific Instagram post; falls back to the official profile URL when null. */
  postUrl: string | null
}

export const instagramConfig = {
  eyebrow: 'On Instagram',
  title: 'Follow the Tapriwala Vibe',
  subtitle: "Chai, conversations and unforgettable moments. Discover what's happening at Tapriwala.",
  profileUrl: siteConfig.links.instagram,
  handle: siteConfig.links.instagramHandle,
  ctaLabel: 'Follow Us on Instagram',
} as const

/**
 * Independent list of curated Tapriwala Peelamedu photographs for the Instagram showcase.
 * Replace image paths or set individual `postUrl` values at any time without changing component code.
 */
export const instagramHighlights: InstagramHighlight[] = [
  {
    id: 'ig-chai-pour',
    image: '/tapriwala-chai-hero.webp',
    alt: 'Freshly brewed glass of masala chai served on a wooden coaster at Tapriwala Peelamedu',
    label: 'Freshly brewed masala chai',
    postUrl: null,
  },
  {
    id: 'ig-arch-nook',
    image: '/tapriwala-arch-corner.jpg',
    alt: 'Sunlit arched steel window and indoor greenery corner at Tapriwala Peelamedu',
    label: 'Sunlit arched corners',
    postUrl: null,
  },
  {
    id: 'ig-table-spread',
    image: '/tapriwala-table.webp',
    alt: 'Chai and snacks arranged on a wooden table at Tapriwala Peelamedu',
    label: 'Chai & snack pairings',
    postUrl: null,
  },
  {
    id: 'ig-entrance',
    image: '/tapriwala-entrance.jpg',
    alt: 'Brick-framed doorway and wrought-iron canopy at Tapriwala Peelamedu',
    label: 'Peelamedu evenings',
    postUrl: null,
  },
]
