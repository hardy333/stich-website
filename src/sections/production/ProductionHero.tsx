const heroImg =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDAPazuVBRbnNzylf0Xi1xq1keN4OBPrzXJFDmbBJKbJ4ZmGn3LAbqLy8_vxNKyLYY9MFxqQSzAb9b1_IdrXIR_ZggN72COszLzkj6o1Wwak4iQgETUZvMUpU6AMwAgVIblDdWYQ2jxqT-Anxu_bm7fhZ_pD09CAmBZjiC5Z0E3i7tfFMsRK5OyEToWis1iDbTjsNCdyXyUOaZXbcRrDLovBbaYx3rpSGVF3SXMiNf3N79jNPXx23XcB0y1VUrar5xNjHEFTU1f0sA'

const heroAlt =
  'A cinematic wide-angle view of a high-tech industrial manufacturing floor with robotic arms and CNC machinery through a clean light-mode atmosphere.'

export function ProductionHero() {
  return (
    <section className="relative flex h-[614px] items-center overflow-hidden bg-primary-container">
      <div className="absolute inset-0 z-0">
        <img className="h-full w-full object-cover opacity-40" src={heroImg} alt={heroAlt} />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-container via-transparent to-transparent" />
      </div>
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-8">
        <p className="mb-4 font-section-title text-section-title text-on-primary-container">PRODUCTION FACILITIES</p>
        <h1 className="mb-6 max-w-2xl font-display-lg text-display-lg text-white">
          High-Performance Manufacturing Infrastructure
        </h1>
        <p className="max-w-xl font-body-base text-body-base text-on-primary-container">
          Utilizing world-class technology and rigorous quality controls to deliver industrial components with
          uncompromising structural integrity and precision.
        </p>
      </div>
    </section>
  )
}
