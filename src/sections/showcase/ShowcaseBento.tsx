const aluminumImg =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBnGvxulqfWsaljA5UWYiQYjjVnhVJIbwvTj8Rpl9F38qS2cVtYUnnhTsEBGZNZX1rRYEV7stauTzOXoepUtVisopSXSZCtUFksVlI9HsyzC3macm3bqVV848YW3eaPXVuCIwu1CIsnXv6pT7BpPXAsoLZkriDUIwbi4PAcYFILJNshZfI7G9zfYWkG7EDDuCoafYap-6tCVOR9TQXsbLDjOxtuy9CivelXKicy-x3vY4fTGdtQ5heQrcLMHCXBLdJHQTfQR1Ojq3c'

const stainlessImg =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCty7gYeyfYweojBFuOkxYX993rNeDFAihe1icgf3JFkZksE1wSsf6RBK-GIb4Kp9O4CML3gfZu_N7Oy1FkXPcnRVfcHYA_Tp3pk7AgQj8EsjgV_i6asPJF4yvfeF3Akla-yX1LVRhTW3v8k-n-PmNs8qXn4iuZ4HWZPnFLtcCZ05oBTusn7EeU5bKyTGbSDX2oxg4FsT0kP6xkuCLsTb6T0otfl7hK68pk2C3L22MPvBEzJgEc3OEvq8npYNyPuB6eYxdNK7EaZfg'

const glassImg =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBn8Gug9AURn2F5CF-NxBpalu8FZfTUmkMeRsWwqNNdOAkxuHm6JuBnjDfSKRjGh7CWApK4qDPJDJLMGv8KywjI_bCsT6pW9avltz52QQfZWUdeMKA0uQW7vbdEg0WgpVcvXzT5Vc4mxc1TOvsz91VoWGCT4pbw2GLcAV2_gOEoU_zII6Gd0QdxKpOPleg5G-97MigbWfxLt7wz_u1Lw3BFQ18q8nDOZyAmN1eH7FI3DZXdfFLF1jD3fFcf1vQyD9OCP4KKEHVJ3AM'

export function ShowcaseBento() {
  return (
    <section className="mb-stack-lg grid grid-cols-12 gap-gutter">
      <div className="group col-span-12 cursor-default md:col-span-8">
        <div className="relative h-[500px] overflow-hidden border border-outline-variant">
          <img
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            src={aluminumImg}
            alt="Extruded aluminum profiles with complex cross-sections in a geometric stack."
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-60" />
          <div className="absolute bottom-0 left-0 p-stack-md text-white">
            <span className="mb-2 block font-section-title uppercase text-white/80">01 Series</span>
            <h2 className="mb-4 font-headline-md">Aluminum Profiles</h2>
            <p className="max-w-md font-body-base text-white/90">
              Lightweight, high-strength structural extrusions designed for architectural and aerospace specifications.
            </p>
          </div>
        </div>
      </div>
      <div className="col-span-12 flex flex-col justify-between border border-outline-variant bg-surface-container p-stack-md md:col-span-4">
        <div>
          <span className="material-symbols-outlined mb-6 block text-4xl text-primary-container">architecture</span>
          <h3 className="mb-4 font-headline-md text-primary">Structural Grade</h3>
          <p className="font-body-base text-on-surface-variant">
            Every component undergoes ultrasonic testing and rigorous load-bearing certification before distribution.
          </p>
        </div>
        <div className="pt-6">
          <button
            type="button"
            className="w-full border border-primary py-4 font-label-bold uppercase text-primary transition-all hover:bg-primary hover:text-white"
          >
            View Specifications
          </button>
        </div>
      </div>
      <div className="group col-span-12 cursor-default md:col-span-4">
        <div className="relative h-[400px] overflow-hidden border border-outline-variant">
          <img
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            src={stainlessImg}
            alt="Polished stainless steel rods and tubes in rhythmic pattern."
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent opacity-40" />
          <div className="absolute bottom-0 left-0 p-stack-sm text-white">
            <h3 className="font-headline-md">Stainless Steel</h3>
            <span className="font-section-title uppercase">Grade 316 / 304</span>
          </div>
        </div>
      </div>
      <div className="group col-span-12 cursor-default md:col-span-8">
        <div className="relative h-[400px] overflow-hidden border border-outline-variant">
          <img
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            src={glassImg}
            alt="Modern office lobby with glass partitions and stainless steel fittings."
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/50 to-transparent opacity-50" />
          <div className="absolute bottom-0 left-0 p-stack-md text-white">
            <h3 className="font-headline-md">Glass Accessories</h3>
            <p className="max-w-lg font-body-base text-white/80">
              Advanced clamping systems and spider fittings for heavy-duty architectural glazing installations.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
