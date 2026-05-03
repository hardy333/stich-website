const cncImg =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAo51ruqoJLf2XGS9Dlr-7OxzgCToUb8-A6G9kdvjNYNB2C30rEM2QNbdKZPLJQh8Y4r7NdHUU0YlOTZB-u9rkvXqCkEuQZDWXvn5fD6eawuc1z1sNtqFBR5wJHmebNjyCIRs4WXNaDV77Df-nl4oXFk68MMNbl9uv2_m_cxLu93hMGOtRSCvbjj1D18P6UaIbmThEQUQskNz3L4FvYpFpp5zA3zfhP_ul2qhNIEbXalM7VJfA9qc19aLmTb4Yt1xL0k41VVMqNBi0'

const cncAlt =
  'A high-performance CNC milling machine in action, cutting a complex steel component with specialized coolant spray. The image is bright, professional, and sharp, capturing the technical precision of the engineering process. The background is a clean, organized industrial facility with a soft-focus depth of field.'

export function ServicesCncMachining() {
  return (
    <div className="mb-32 grid grid-cols-1 items-center gap-12 md:grid-cols-12">
      <div className="md:col-span-5">
        <div className="mb-6 h-1 w-12 bg-primary" />
        <h2 className="mb-4 font-headline-md text-headline-md uppercase tracking-tighter text-primary">
          CNC Machining
        </h2>
        <p className="mb-8 font-body-base text-body-base leading-relaxed text-secondary">
          Our high-precision CNC machining centers deliver complex geometries with micron-level tolerances. We
          specialize in both small-batch prototyping and large-scale industrial production, ensuring consistency
          across every component.
        </p>
        <ul className="space-y-4">
          <li className="flex items-start gap-3">
            <span className="material-symbols-outlined mt-1 text-primary">settings_suggest</span>
            <span className="font-label-bold text-label-bold uppercase text-on-surface">
              5-Axis Milling Capabilities
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="material-symbols-outlined mt-1 text-primary">precision_manufacturing</span>
            <span className="font-label-bold text-label-bold uppercase text-on-surface">
              Micron-Level Tolerance (+/- 0.005mm)
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="material-symbols-outlined mt-1 text-primary">inventory_2</span>
            <span className="font-label-bold text-label-bold uppercase text-on-surface">
              Multi-Material Versatility (Steel, Alloys, Titanium)
            </span>
          </li>
        </ul>
      </div>
      <div className="md:col-span-7">
        <div className="border border-slate-200 bg-white p-4">
          <img
            className="h-[400px] w-full border border-slate-100 object-cover"
            src={cncImg}
            alt={cncAlt}
          />
        </div>
      </div>
    </div>
  )
}
