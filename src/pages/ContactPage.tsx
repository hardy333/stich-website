import { SiteHeader } from '@/components/SiteHeader'
import { ContactFooter } from '@/sections/contact/ContactFooter'
import { ContactFormSection } from '@/sections/contact/ContactFormSection'
import { ContactHero } from '@/sections/contact/ContactHero'
import { ContactOffices } from '@/sections/contact/ContactOffices'
import { ContactSidebar } from '@/sections/contact/ContactSidebar'

export function ContactPage() {
  return (
    <>
      <SiteHeader activeItem="contact" />
      <main className="mx-auto max-w-[1280px] px-8 pb-stack-lg pt-28">
        <ContactHero />
        <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12">
          <ContactFormSection />
          <ContactSidebar />
        </div>
        <ContactOffices />
      </main>
      <ContactFooter />
    </>
  )
}
