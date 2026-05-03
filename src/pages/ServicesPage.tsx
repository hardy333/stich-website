import { SiteHeader } from '@/components/SiteHeader'
import { ServicesCncMachining } from '@/sections/services/ServicesCncMachining'
import { ServicesFinishingBento } from '@/sections/services/ServicesFinishingBento'
import { ServicesHero } from '@/sections/services/ServicesHero'
import { ServicesPlasmaForgingRow } from '@/sections/services/ServicesPlasmaForgingRow'
import { ServicesSiteFooter } from '@/sections/services/ServicesSiteFooter'
import { ServicesTechConsultationCta } from '@/sections/services/ServicesTechConsultationCta'
import { ServicesWelding } from '@/sections/services/ServicesWelding'

export function ServicesPage() {
  return (
    <>
      <SiteHeader activeItem="services" />
      <main className="pt-20">
        <ServicesHero />
        <section className="blueprint-grid mx-auto max-w-[1280px] px-8 py-20">
          <ServicesCncMachining />
          <ServicesPlasmaForgingRow />
          <ServicesWelding />
          <ServicesFinishingBento />
        </section>
        <ServicesTechConsultationCta />
      </main>
      <ServicesSiteFooter />
    </>
  )
}
