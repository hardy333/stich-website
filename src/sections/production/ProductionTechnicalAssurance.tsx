export function ProductionTechnicalAssurance() {
  return (
    <section className="border-y border-outline-variant bg-surface-container-low py-stack-lg">
      <div className="mx-auto max-w-[1280px] px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          <div className="flex gap-6">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-outline-variant bg-white">
              <span className="material-symbols-outlined text-primary-container">verified</span>
            </div>
            <div>
              <h4 className="mb-2 font-label-bold uppercase text-on-surface">ISO 9001 Certified</h4>
              <p className="text-sm text-on-surface-variant">
                Stringent quality management systems integrated into every production phase.
              </p>
            </div>
          </div>
          <div className="flex gap-6">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-outline-variant bg-white">
              <span className="material-symbols-outlined text-primary-container">biotech</span>
            </div>
            <div>
              <h4 className="mb-2 font-label-bold uppercase text-on-surface">Metallurgical Lab</h4>
              <p className="text-sm text-on-surface-variant">
                On-site material testing and chemical analysis for every batch of raw steel.
              </p>
            </div>
          </div>
          <div className="flex gap-6">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-outline-variant bg-white">
              <span className="material-symbols-outlined text-primary-container">visibility</span>
            </div>
            <div>
              <h4 className="mb-2 font-label-bold uppercase text-on-surface">Non-Destructive Testing</h4>
              <p className="text-sm text-on-surface-variant">
                Advanced ultrasonic and X-ray inspection to ensure internal structural integrity.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
