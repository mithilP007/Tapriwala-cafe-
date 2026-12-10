import Image from 'next/image'
import Link from 'next/link'

export function BrandLogo({ footer = false }: { footer?: boolean }) {
  return (
    <Link className={footer ? 'brand-logo footer-logo' : 'brand-logo'} href="/" aria-label="Tapriwala home">
      <Image src="/tapriwala-logo.png" alt="Tapriwala — The Contemporary Tea Cafe" width={240} height={138} priority={!footer} />
    </Link>
  )
}
