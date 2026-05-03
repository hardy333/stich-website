export function ContactOffices() {
  return (
    <section className="mt-stack-lg border-t border-outline-variant pt-stack-md">
      <h3 className="mb-8 font-section-title uppercase text-primary text-section-title">Global Logistics Hubs</h3>
      <div className="grid grid-cols-1 gap-gutter md:grid-cols-3">
        <div className="space-y-2">
          <h5 className="font-label-bold text-label-bold text-on-surface">EMEA Region</h5>
          <p className="font-body-base text-body-base text-on-surface-variant">
            Rotterdam Port Hub, Building 4
            <br />
            Netherlands
          </p>
        </div>
        <div className="space-y-2">
          <h5 className="font-label-bold text-label-bold text-on-surface">APAC Region</h5>
          <p className="font-body-base text-body-base text-on-surface-variant">
            Singapore Industrial Park, Unit 12
            <br />
            Singapore
          </p>
        </div>
        <div className="space-y-2">
          <h5 className="font-label-bold text-label-bold text-on-surface">LATAM Region</h5>
          <p className="font-body-base text-body-base text-on-surface-variant">
            São Paulo Steel Plaza, Level 8
            <br />
            Brazil
          </p>
        </div>
      </div>
    </section>
  )
}
