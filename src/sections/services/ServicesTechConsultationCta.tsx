export function ServicesTechConsultationCta() {
  return (
    <section className="border-t border-slate-200 bg-surface-container-low">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-12 px-8 py-20 md:flex-row">
        <div className="max-w-2xl text-center md:text-left">
          <h2 className="mb-4 font-headline-md text-headline-md uppercase text-primary">Technical consultation</h2>
          <p className="text-secondary">
            Consult with our lead engineers for project feasibility studies and material specification guidance.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-4">
          <button
            type="button"
            className="bg-primary px-10 py-4 font-label-bold uppercase tracking-widest text-white transition-colors hover:bg-on-primary-fixed"
          >
            Book a Technical Call
          </button>
          <button
            type="button"
            className="border border-slate-300 bg-white px-10 py-4 font-label-bold uppercase tracking-widest text-primary transition-colors hover:bg-slate-50"
          >
            Capabilities Deck (PDF)
          </button>
        </div>
      </div>
    </section>
  )
}
