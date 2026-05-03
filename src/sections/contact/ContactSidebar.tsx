const mapImg =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDQsAv2dZ9GXKHIUGgeKLmH6xAOQlQc_BRJ2lts2Fp89nbUlSGqce8VaOT2xKQpSM2J3lMWORVSUt3Ibt48Rw06aS57ef5JrMKEASSp1b7kPqmVie1ZXO1HZmncjRMFVAY-J8fgibCYUeZ5Dp6GBzTVMx57CZP4AqJYD3BtDSCngZKDzynDvUECnE8VGoHINo378sKYPdhlhcHoMPCL02f93IRpELtdvBT4hTw0ES8zXEUDTKb6GUassBkNX2n-eop3-b2Gwj4J7mY'

export function ContactSidebar() {
  return (
    <aside className="space-y-gutter lg:col-span-5">
      <div className="grid grid-cols-1 gap-4">
        <div className="flex items-start gap-4 border border-outline-variant bg-surface-container-low p-6">
          <span className="material-symbols-outlined text-3xl text-primary-container">location_on</span>
          <div>
            <h4 className="mb-1 font-label-bold text-primary text-label-bold">Global Headquarters</h4>
            <p className="font-body-base text-body-base text-on-surface-variant">
              450 Steelworks Boulevard,
              <br />
              Manufacturing District,
              <br />
              Pittsburgh, PA 15201, USA
            </p>
          </div>
        </div>
        <div className="flex items-start gap-4 border border-outline-variant bg-surface-container-low p-6">
          <span className="material-symbols-outlined text-3xl text-primary-container">call</span>
          <div>
            <h4 className="mb-1 font-label-bold text-primary text-label-bold">Direct Line</h4>
            <p className="font-body-base text-body-base text-on-surface-variant">+1 (412) 555-0198</p>
            <p className="mt-1 font-label-bold text-label-bold text-on-tertiary-container">
              Available 24/7 for Enterprise Clients
            </p>
          </div>
        </div>
        <div className="flex items-start gap-4 border border-outline-variant bg-surface-container-low p-6">
          <span className="material-symbols-outlined text-3xl text-primary-container">mail</span>
          <div>
            <h4 className="mb-1 font-label-bold text-primary text-label-bold">General Correspondence</h4>
            <p className="font-body-base text-body-base text-on-surface-variant">contact@industrialsteel.com</p>
          </div>
        </div>
      </div>
      <div className="relative aspect-square overflow-hidden border border-outline-variant bg-surface-variant md:aspect-video lg:aspect-auto lg:h-80">
        <img className="h-full w-full object-cover opacity-60 grayscale" src={mapImg} alt="Map style view of industrial zone near Pittsburgh." />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="rounded-full bg-primary-container p-4 shadow-lg">
            <span className="material-symbols-outlined text-4xl text-on-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
              factory
            </span>
          </div>
        </div>
        <div className="absolute bottom-4 left-4 border border-outline-variant bg-white px-4 py-2 font-label-bold text-label-bold text-primary shadow-sm">
          Main Fabrication Plant
        </div>
      </div>
    </aside>
  )
}
