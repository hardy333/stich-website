export function ShowcaseApplications() {
  return (
    <section className="mb-stack-lg">
      <div className="mb-stack-md flex items-center gap-4">
        <h2 className="font-section-title uppercase text-primary">Application Categories</h2>
        <div className="h-px flex-grow bg-outline-variant" />
      </div>
      <div className="grid grid-cols-1 gap-gutter md:grid-cols-3">
        <div className="group border border-outline-variant bg-white p-stack-md transition-colors hover:border-primary-container">
          <span className="material-symbols-outlined mb-4 block text-primary-container">factory</span>
          <h4 className="mb-2 font-label-bold uppercase">Industrial Frameworks</h4>
          <p className="mb-4 font-body-base text-sm text-on-surface-variant">
            Modular systems for automated production lines and heavy-duty machinery housing.
          </p>
          <span className="material-symbols-outlined opacity-0 transition-opacity group-hover:opacity-100">
            arrow_forward
          </span>
        </div>
        <div className="group border border-outline-variant bg-white p-stack-md transition-colors hover:border-primary-container">
          <span className="material-symbols-outlined mb-4 block text-primary-container">apartment</span>
          <h4 className="mb-2 font-label-bold uppercase">Facade Systems</h4>
          <p className="mb-4 font-body-base text-sm text-on-surface-variant">
            Exterior cladding solutions and structural glazing support for high-rise commercial architecture.
          </p>
          <span className="material-symbols-outlined opacity-0 transition-opacity group-hover:opacity-100">
            arrow_forward
          </span>
        </div>
        <div className="group border border-outline-variant bg-white p-stack-md transition-colors hover:border-primary-container">
          <span className="material-symbols-outlined mb-4 block text-primary-container">precision_manufacturing</span>
          <h4 className="mb-2 font-label-bold uppercase">Precision Fittings</h4>
          <p className="mb-4 font-body-base text-sm text-on-surface-variant">
            Micro-machined components and connector hardware for specialized engineering tasks.
          </p>
          <span className="material-symbols-outlined opacity-0 transition-opacity group-hover:opacity-100">
            arrow_forward
          </span>
        </div>
      </div>
    </section>
  )
}
