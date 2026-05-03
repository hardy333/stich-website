const weldingImg =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuD3nYQSmz5Zdp_CZsTtjQI6yJGckwyAEaxlrKNBJZf9d6M0czBairR0sGnT7csRucrzd7udeq86ICEPyYy6VLz35gpCBP6BAjHCvBUivK7DPJddto_Ct62yyIeojrrF4o-Pb5IQyBLh2QMK5rj-D0B1bmOhld45W77S69BPKgQkVBT4iBSfL3HxrUN8GYKmTXh1_JIKrIckSUshmFfRplPivPWFjdrRRy26NZtDDfVKWl_55yxF0e2IBoTSYq8l1P_egtVwcwYhQUc'

const weldingAlt =
  'A specialized welding robotic arm performing high-precision TIG welding on a structural steel frame. The image emphasizes automation and reliability in a brightly lit industrial workspace. The sparks are minimal and controlled, showcasing the efficiency and cleanliness of modern industrial steel fabrication techniques.'

export function ServicesWelding() {
  return (
    <div className="mb-32 grid grid-cols-1 items-center gap-12 md:grid-cols-12">
      <div className="order-2 md:order-1 md:col-span-7">
        <div className="border border-slate-200 bg-white p-4">
          <img
            className="h-[400px] w-full border border-slate-100 object-cover"
            src={weldingImg}
            alt={weldingAlt}
          />
        </div>
      </div>
      <div className="order-1 md:order-2 md:col-span-5">
        <div className="mb-6 h-1 w-12 bg-primary" />
        <h2 className="mb-4 font-headline-md text-headline-md uppercase tracking-tighter text-primary">
          Precision Welding
        </h2>
        <p className="mb-8 font-body-base text-body-base leading-relaxed text-secondary">
          Certified structural welding services employing MIG, TIG, and Robotic Submerged Arc processes. Every
          joint undergoes rigorous ultrasonic testing to meet global safety standards.
        </p>
        <div className="grid grid-cols-2 gap-4">
          <div className="border border-slate-100 bg-surface-container-low p-4">
            <span className="material-symbols-outlined mb-2 text-primary">verified</span>
            <div className="text-label-bold text-xs uppercase tracking-widest text-slate-500">ASME Certified</div>
          </div>
          <div className="border border-slate-100 bg-surface-container-low p-4">
            <span className="material-symbols-outlined mb-2 text-primary">biotech</span>
            <span className="text-label-bold text-xs uppercase tracking-widest text-slate-500">NDT Testing</span>
          </div>
        </div>
      </div>
    </div>
  )
}
