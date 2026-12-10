'use client'

import dynamic from 'next/dynamic'
import Image from 'next/image'

const DynamicChaiSteamScene = dynamic(
  () => import('@/components/chai-steam-scene').then((mod) => mod.ChaiSteamScene),
  {
    ssr: false,
    loading: () => (
      <div className="chai-scene chai-scene-fallback" aria-label="Loading interactive 3D chai scene">
        <Image
          className="hero-product-image"
          src="/tapriwala-chai-hero.webp"
          alt="A freshly brewed glass of Indian chai"
          fill
          sizes="(max-width: 760px) 100vw, 60vw"
        />
      </div>
    ),
  },
)

export function ChaiSteamSceneLazy() {
  return <DynamicChaiSteamScene />
}
