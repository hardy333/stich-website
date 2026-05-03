import { Link } from 'react-router-dom'

export function ShowcaseCta() {
  return (
    <section className="flex flex-col items-center bg-primary p-stack-lg text-center">
      <h2 className="mb-4 font-headline-md text-white">Technical Documentation</h2>
      <p className="mb-8 max-w-xl font-body-base text-primary-fixed">
        Access full CAD drawings, metallurgical reports, and compliance certifications for all product lines.
      </p>
      <div className="flex flex-col gap-4 sm:flex-row">
        <button
          type="button"
          className="flex items-center justify-center gap-2 bg-white px-8 py-4 font-label-bold text-xs uppercase text-primary"
        >
          <span className="material-symbols-outlined">download</span>
          Download Catalog
        </button>
        <Link
          to="/contact"
          className="border border-white px-8 py-4 font-label-bold text-xs uppercase text-white transition-colors hover:bg-white/10"
        >
          Speak with an Engineer
        </Link>
      </div>
    </section>
  )
}
