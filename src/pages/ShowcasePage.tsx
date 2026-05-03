import { SiteHeader } from '@/components/SiteHeader'
import { ShowcaseApplications } from '@/sections/showcase/ShowcaseApplications'
import { ShowcaseBento } from '@/sections/showcase/ShowcaseBento'
import { ShowcaseCta } from '@/sections/showcase/ShowcaseCta'
import { ShowcaseFooter } from '@/sections/showcase/ShowcaseFooter'
import { ShowcaseHero } from '@/sections/showcase/ShowcaseHero'

export function ShowcasePage() {
  return (
    <>
      <SiteHeader activeItem="showcase" />
      <main className="mx-auto max-w-[1280px] px-8 pb-stack-lg pt-28">
        <ShowcaseHero />
        <ShowcaseBento />
        <ShowcaseApplications />
        <ShowcaseCta />
      </main>
      <ShowcaseFooter />
    </>
  )
}
