export function ShowcaseHero() {
  return (
    <section className="mb-stack-lg">
      <div className="mb-stack-md flex flex-col justify-between gap-gutter border-b border-outline-variant pb-stack-sm md:flex-row md:items-end">
        <div className="max-w-2xl">
          <span className="mb-4 block font-section-title uppercase text-primary">Product Engineering</span>
          <h1 className="mb-6 font-display-lg text-primary">Component Excellence</h1>
          <p className="font-body-base leading-relaxed text-on-surface-variant">
            Precision-engineered solutions for high-performance structural applications. Our catalog represents decades of
            metallurgical innovation and structural mastery.
          </p>
        </div>
        <div className="mb-2 flex items-center gap-4 text-primary">
          <span className="font-label-bold">FILTER BY SPECIFICATION</span>
          <span className="material-symbols-outlined">tune</span>
        </div>
      </div>
    </section>
  )
}
