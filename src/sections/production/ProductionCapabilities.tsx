const cncImg =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuA5ME1470xn4XMKUyTou9Aa67Kd1IpRfSCseQ8H1QcRDEIYU11vwrtSqwAt9s3IVqNNcTx-fNOd3CC9BkEPe0vqv59ocdfyD3gqs0sPeyyvxLNHRZFbWWXYLAHovdF3IsW5IrsfKXYwitBbynSqT0h18i0AwWeScbPvbweGfsRyghwiOCXsLK-SqaO3j6Ck2Ygkk-uPX856iLL3WlqXiYu74R7AzSXKifLQmYoIcJHRor_pDLxqqnVzWLUbgHpAYDPlUwpXVEupvxQ'

const forgingImg =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDGfLDqI5F4B-opWwtAm_WYND3lZ_BmxgbRaWV7cXKu13Jzn_LuSUB2M_b9zGhZ8tpb_ePSTlbSIHS4BpZnsNAZnUQLtcdn8P8lShz7I7hBROzVUAfg_b_exYvYENGrj8O6dk82KfWFwZwc1wbJbOGYoUXK2rPiT6ZhqRooTmKMJgLq7VpoERb1kLtll29cT2_9Jxj2nAc8Eg_IKLKhy__EpfNlhcwPg15cxsRy3O3ixh3O6UZdRQ3AQxIpbH-aR8p7UUUB0cES49E'

const coatingImg =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuB-wn4pntRc6meVx0SLWlDtCBFeW7hV8I9vGAQnhZRqYf1H-YIRRJzl_ZSGGkLbzz7NKj4rX2ka2zeWksalKzgI2V0G6ucbdYXV_mVZeozuldpqiTzEe6oHgO9eKToVkxOjID_npBbTwNq5IQQ-peu6VgTjQsbEhVehK97Xf2OVxrHIHtdAKWuXibFD75CebzlgxAaEBTK-mjG-35pacZd0i7AMgzx72p2V4V4p6Uw76pQJKKoI9u2DX5VqbW0DNB4tKclc4qe-dR4'

export function ProductionCapabilities() {
  return (
    <section className="relative overflow-hidden bg-surface py-stack-lg">
      <div className="blueprint-grid-dots pointer-events-none absolute inset-0" />
      <div className="relative z-10 mx-auto max-w-[1280px] px-8">
        <div className="mb-stack-md flex flex-col justify-between border-l-4 border-primary-container pl-6 md:flex-row md:items-end">
          <div>
            <p className="font-section-title uppercase text-on-surface-variant text-section-title">
              Expertise &amp; Capacity
            </p>
            <h2 className="font-headline-md text-headline-md text-on-surface">Precision at Scale</h2>
          </div>
          <p className="mt-4 max-w-md font-body-base text-body-base text-on-surface-variant md:mt-0">
            Our facilities operate 24/7, integrating synchronized production lines with real-time telemetry and
            AI-driven quality assurance.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-gutter md:grid-cols-12">
          <div className="group border border-outline-variant bg-surface-container-lowest p-stack-sm transition-all hover:border-primary-container md:col-span-8">
            <div className="relative mb-6 h-[400px] overflow-hidden">
              <img
                className="h-full w-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0"
                src={cncImg}
                alt="5-axis CNC machining center cutting high-grade steel with high-pressure coolant spray."
              />
              <div className="absolute left-4 top-4 bg-primary px-3 py-1 text-xs font-bold uppercase tracking-widest text-white">
                Advanced CNC
              </div>
            </div>
            <div className="px-4 pb-4">
              <h3 className="mb-2 font-headline-md text-[24px] text-on-surface">5-Axis Precision Machining</h3>
              <p className="mb-6 font-body-base text-on-surface-variant">
                Our CNC center houses 42 high-speed machining units capable of micron-level tolerances for complex
                aerospace and energy components.
              </p>
              <div className="grid grid-cols-3 gap-4 border-t border-outline-variant pt-6">
                <div>
                  <span className="block font-label-bold text-primary-container">42 Units</span>
                  <span className="text-xs uppercase text-outline">Capacity</span>
                </div>
                <div>
                  <span className="block font-label-bold text-primary-container">±0.005mm</span>
                  <span className="text-xs uppercase text-outline">Tolerance</span>
                </div>
                <div>
                  <span className="block font-label-bold text-primary-container">Live Telemetry</span>
                  <span className="text-xs uppercase text-outline">Monitoring</span>
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-gutter md:col-span-4">
            <div className="bg-primary-container p-8 text-white">
              <span className="material-symbols-outlined mb-4 text-4xl">factory</span>
              <h4 className="mb-2 font-label-bold text-lg">Facility Total Area</h4>
              <p className="mb-4 text-3xl font-black">250,000 m²</p>
              <p className="text-sm opacity-80">
                Our main campus integrates R&amp;D, production, and global logistics within a single high-security
                perimeter.
              </p>
            </div>
            <div className="border border-outline-variant bg-surface-container p-8">
              <span className="material-symbols-outlined mb-4 text-4xl text-primary-container">
                precision_manufacturing
              </span>
              <h4 className="mb-2 font-label-bold text-lg text-on-surface">Automated Output</h4>
              <p className="mb-4 text-3xl font-black text-primary-container">98.4%</p>
              <p className="text-sm text-on-surface-variant">
                Efficiency rating achieved through full-stack automation and lean manufacturing protocols.
              </p>
            </div>
          </div>
          <div className="group border border-outline-variant bg-surface-container-lowest p-stack-sm transition-all hover:border-primary-container md:col-span-6">
            <div className="relative mb-6 h-[300px] overflow-hidden">
              <img
                className="h-full w-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0"
                src={forgingImg}
                alt="Heavy industrial forging facility with massive hydraulic presses and glowing steel billets."
              />
            </div>
            <div className="px-4 pb-4">
              <h3 className="mb-2 font-headline-md text-[24px] text-on-surface">Heavy Forging Equipment</h3>
              <p className="mb-4 font-body-base text-on-surface-variant">
                Capable of handling single-piece forgings up to 50 tons, our heavy forge is the cornerstone of our
                structural steel production.
              </p>
              <span className="inline-flex items-center gap-2 font-section-title text-xs uppercase text-primary-container hover:underline">
                Technical Specifications <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </span>
            </div>
          </div>
          <div className="group border border-outline-variant bg-surface-container-lowest p-stack-sm transition-all hover:border-primary-container md:col-span-6">
            <div className="relative mb-6 h-[300px] overflow-hidden">
              <img
                className="h-full w-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0"
                src={coatingImg}
                alt="Clean coating line facility with automated spray arms applying protective finishes."
              />
            </div>
            <div className="px-4 pb-4">
              <h3 className="mb-2 font-headline-md text-[24px] text-on-surface">Automated Coating Lines</h3>
              <p className="mb-4 font-body-base text-on-surface-variant">
                Precision surface treatment and corrosion protection using electrostatic and thermal-spray technologies
                for extreme environments.
              </p>
              <span className="inline-flex items-center gap-2 font-section-title text-xs uppercase text-primary-container hover:underline">
                View Protective Grades <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
