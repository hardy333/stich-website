import { SiteHeader } from '@/components/SiteHeader'
import { ProductionCapabilities } from '@/sections/production/ProductionCapabilities'
import { ProductionFacilityCta } from '@/sections/production/ProductionFacilityCta'
import { ProductionFooter } from '@/sections/production/ProductionFooter'
import { ProductionHero } from '@/sections/production/ProductionHero'
import { ProductionTechnicalAssurance } from '@/sections/production/ProductionTechnicalAssurance'

export function ProductionFacilitiesPage() {
  return (
    <>
      <SiteHeader activeItem="facilities" />
      <main className="pt-20">
        <ProductionHero />
        <ProductionCapabilities />
        <ProductionTechnicalAssurance />
        <ProductionFacilityCta />
      </main>
      <ProductionFooter />
    </>
  )
}
