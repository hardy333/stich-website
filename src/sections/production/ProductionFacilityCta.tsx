const mapImg =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDJ-MXXx_uPc_5Ok7lCeVsIj3lh3FBnj2UQP6TIrr_s0FWcHUELAi_WWNf8csmuFMyq1FenGIc1def90UZJuqD4WqurSQbCg-Cs012wjB9K3QjfGQTgAX4fWpvm8NSyj3FN93CiuvXFpG40ywelyb9iL-tv7DLnFrSe7Ofw8j1Zr29cQ6bjzjXBgOwrXFuj6HAyHXvfsvB8Efm_Aqgg2miSfcfq74vYKi7s496NPfa1kpJx62K9X6lNvdoFxAiiywcVqpO8S8WrIGQ'

const mapAlt =
  'Stylized map graphic with glowing nodes representing industrial facilities across North America and Europe.'

export function ProductionFacilityCta() {
  return (
    <section className="bg-white py-stack-lg">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-16 px-8 md:grid-cols-2">
        <div>
          <p className="mb-4 font-section-title uppercase text-on-tertiary-container text-section-title">
            GLOBAL REACH
          </p>
          <h2 className="mb-6 font-headline-md text-headline-md text-on-surface">Strategic Production Hubs</h2>
          <p className="mb-8 font-body-base text-on-surface-variant">
            Our primary manufacturing centers are located near key logistics hubs, ensuring rapid deployment of
            structural components to infrastructure projects worldwide. We offer facility tours for procurement teams
            and engineering leads.
          </p>
          <div className="space-y-4">
            <button
              type="button"
              className="flex w-full items-center justify-center gap-3 bg-[#002D62] px-8 py-4 font-label-bold uppercase text-white md:w-auto"
            >
              Schedule Facility Tour <span className="material-symbols-outlined">calendar_today</span>
            </button>
            <button
              type="button"
              className="flex w-full items-center justify-center gap-3 border border-outline px-8 py-4 font-label-bold uppercase text-on-surface transition-colors hover:bg-surface md:w-auto"
            >
              Download Capabilities PDF <span className="material-symbols-outlined">download</span>
            </button>
          </div>
        </div>
        <div className="relative aspect-square overflow-hidden border border-outline-variant bg-surface-container-high md:aspect-video">
          <img className="h-full w-full object-cover opacity-80 grayscale" src={mapImg} alt={mapAlt} />
          <div className="blueprint-grid-dots pointer-events-none absolute inset-0 opacity-30" />
        </div>
      </div>
    </section>
  )
}
