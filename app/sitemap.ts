import type { MetadataRoute } from 'next'
import { siteConfig } from '@/lib/site-config'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl.replace(/\/$/, '')
  const routes = [
    { path: '', changeFrequency: 'weekly' as const, priority: 1 },
    { path: '/menu', changeFrequency: 'weekly' as const, priority: 0.9 },
    { path: '/ambience', changeFrequency: 'monthly' as const, priority: 0.8 },
    { path: '/our-story', changeFrequency: 'monthly' as const, priority: 0.7 },
    { path: '/visit-us', changeFrequency: 'weekly' as const, priority: 0.9 },
  ]

  return routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: new Date(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }))
}
