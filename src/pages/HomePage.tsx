import { SiteHeader } from '@/components/SiteHeader'
import { HomeCoreCapabilities } from '@/sections/home/HomeCoreCapabilities'
import { HomeCtaBanner } from '@/sections/home/HomeCtaBanner'
import { HomeFooter } from '@/sections/home/HomeFooter'
import { HomeHero } from '@/sections/home/HomeHero'
import { HomeIndustriesServed } from '@/sections/home/HomeIndustriesServed'
import { HomeIntro } from '@/sections/home/HomeIntro'

export function HomePage() {
  return (
    <>
      <SiteHeader activeItem="solutions" />
      <main className="pt-20">
        <HomeHero />
        <HomeIntro />
        <HomeCoreCapabilities />
        <HomeIndustriesServed />
        <HomeCtaBanner />
      </main>
      <HomeFooter />
    </>
  )
}
