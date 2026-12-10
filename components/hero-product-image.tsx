import Image from 'next/image'
import { TeaLeafMark } from '@/components/botanical-accents'

export function HeroProductImage() {
  return (
    <div className="hero-photo-stage">
      <div className="hero-photo-wrap">
        <Image
          className="hero-product-image"
          src="/tapriwala-chai-hero.webp"
          alt="A freshly brewed glass of Indian chai served on a wooden coaster with cardamom and tea leaves"
          fill
          priority
          sizes="(max-width: 640px) 100vw, 52vw"
        />
        <span className="chai-scene-note">A little warmth, in every cup.</span>
      </div>
      <svg className="hero-golden-swirl" viewBox="0 0 420 140" fill="none" aria-hidden="true">
        <path
          d="M20 76C110 128 295 122 396 42"
          stroke="#E9AA16"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeOpacity="0.65"
        />
        <path
          d="M52 54C135 98 286 96 368 28"
          stroke="#E9AA16"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeOpacity="0.4"
        />
      </svg>
      <TeaLeafMark className="hero-leaf hero-leaf-left" />
      <TeaLeafMark className="hero-leaf hero-leaf-right" flip />
    </div>
  )
}
