import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { CafeGallery } from '@/components/cafe-gallery'

export const metadata: Metadata = { title: 'Photo Gallery | Tapriwala', description: 'Explore photographs of Tapriwala café, chai and Peelamedu experiences.' }

export default function GalleryPage() {
  return <><SiteHeader /><main className="interior-page gallery-page"><CafeGallery standalone /></main><SiteFooter /></>
}
