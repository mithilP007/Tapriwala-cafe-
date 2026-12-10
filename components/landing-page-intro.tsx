import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export function LandingPageIntro({ eyebrow, title, description }: { eyebrow: string; title: React.ReactNode; description: string }) {
  return (
    <section className="landing-intro section-shell">
      <Link className="back-link" href="/"><ArrowLeft aria-hidden="true" /> Back to Tapriwala</Link>
      <p className="eyebrow"><span className="eyebrow-line" /> {eyebrow}</p>
      <h1 className="font-serif">{title}</h1>
      <p className="landing-intro-description">{description}</p>
    </section>
  )
}
