import { SiteHeader } from '@/components/SiteHeader'
import { AboutCta } from '@/sections/about/AboutCta'
import { AboutExpertise } from '@/sections/about/AboutExpertise'
import { AboutFooter } from '@/sections/about/AboutFooter'
import { AboutHero } from '@/sections/about/AboutHero'
import { AboutMission } from '@/sections/about/AboutMission'
import { AboutTimeline } from '@/sections/about/AboutTimeline'

export function AboutPage() {
  return (
    <>
      <SiteHeader activeItem="about" />
      <main className="mt-20">
        <AboutHero />
        <AboutMission />
        <AboutExpertise />
        <AboutTimeline />
        <AboutCta />
      </main>
      <AboutFooter />
    </>
  )
}
