'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu as MenuIcon, X } from 'lucide-react'
import { BrandLogo } from '@/components/brand-logo'
import { InstagramIcon } from '@/components/instagram-icon'
import { siteConfig } from '@/lib/site-config'

const links = [
  { label: 'Home', href: '/' },
  { label: 'Menu', href: '/menu' },
  { label: 'Ambience', href: '/ambience' },
  { label: 'Our story', href: '/our-story' },
  { label: 'Visit us', href: '/visit-us' },
]

export function SiteHeader() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const mobileMenuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!menuOpen) return
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    function onPointerDown(event: MouseEvent) {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target as Node)) {
        setMenuOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    document.addEventListener('mousedown', onPointerDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('mousedown', onPointerDown)
    }
  }, [menuOpen])

  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div className="header-inner section-shell">
        <BrandLogo />
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((link) => (
            <Link
              href={link.href}
              key={link.href}
              aria-current={pathname === link.href ? 'page' : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <a
            className="header-social-link"
            href={siteConfig.links.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow Tapriwala Peelamedu on Instagram"
            title="Instagram (@tapriwala_peelamedu)"
          >
            <InstagramIcon />
          </a>
          <Link
            className="header-cta"
            href="/visit-us"
            aria-current={pathname === '/visit-us' ? 'page' : undefined}
          >
            Find us <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
        <div className="mobile-header-controls">
          <a
            className="header-social-link mobile-social-link"
            href={siteConfig.links.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow Tapriwala Peelamedu on Instagram"
          >
            <InstagramIcon />
          </a>
          <div className="mobile-menu" ref={mobileMenuRef}>
            <button
              type="button"
              className="mobile-menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-panel"
              aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X aria-hidden="true" /> : <MenuIcon aria-hidden="true" />}
            </button>
            {menuOpen && (
              <nav id="mobile-navigation-panel" aria-label="Mobile navigation">
                {links.map((link) => (
                  <Link
                    href={link.href}
                    key={link.href}
                    aria-current={pathname === link.href ? 'page' : undefined}
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
                <a
                  href={siteConfig.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mobile-drawer-social"
                  onClick={() => setMenuOpen(false)}
                >
                  <InstagramIcon /> Instagram ({siteConfig.links.instagramHandle})
                </a>
              </nav>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
