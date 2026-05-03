const heroImg =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCqH2YnzEFqXM_SBHac_60yEw9wdbBz3NU-z-QjVLhRNGzThA9ZybaxZwu4rcK7PYWu6AfY_bsmnVKSMsfYbYiwS_SnrionCjLR30HmjL_5TIEJw_xjObhMoDexRdNkHTiz48w8Xnf-5FeudwzsF99Clnl2ZC0KSQONdBC5B7lx4q9PjOSFx7eQI0XIRKHLMyZ1f1aatuvz4boInh4n_WEht0EMnslR4XwNU8kDPuaURPRc8N1kH8pcV-zPAsKDTGluQBFjzqqFdjY'

const heroAlt =
  'Close-up shot of heavy duty industrial steel fabrication process. Sparks fly from a high-precision welding machine in a dark, moody factory environment. The lighting is focused and dramatic, highlighting the metallic texture and engineering precision of IndustrialSteel production line. Clean blue and gray tones dominate the scene.'

export function ServicesHero() {
  return (
    <section className="relative flex h-[400px] items-center justify-center overflow-hidden bg-primary">
      <div className="absolute inset-0 opacity-30 mix-blend-overlay">
        <img className="h-full w-full object-cover" src={heroImg} alt={heroAlt} />
      </div>
      <div className="relative z-10 px-8 text-center">
        <h2 className="mb-4 font-section-title text-section-title uppercase text-surface-container-lowest">
          Manufacturing Excellence
        </h2>
        <h1 className="mx-auto max-w-3xl font-display-lg text-display-lg text-white">
          Precision Engineering &amp; Industrial Services
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-primary-fixed">
          Delivering high-performance manufacturing solutions across seven core specialized disciplines,
          engineered for structural integrity and technical superiority.
        </p>
      </div>
    </section>
  )
}
