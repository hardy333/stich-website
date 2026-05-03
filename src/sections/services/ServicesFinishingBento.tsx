export function ServicesFinishingBento() {
  return (
    <div className="mb-32">
      <h2 className="mb-12 text-center font-headline-md text-headline-md uppercase tracking-tighter text-primary">
        Surface Engineering &amp; Finishing
      </h2>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        <div className="flex flex-col justify-between border border-slate-200 bg-white p-8">
          <div>
            <span className="material-symbols-outlined mb-4 text-4xl text-[#002D62]">texture</span>
            <h4 className="mb-4 font-label-bold text-lg uppercase text-primary">Sandblasting</h4>
            <p className="mb-6 text-sm leading-relaxed text-secondary">
              Controlled abrasive blasting to prepare surfaces for coating, removing oxides and creating the ideal
              mechanical bond.
            </p>
          </div>
          <ul className="space-y-2 border-t border-slate-100 pt-6">
            <li className="flex items-center gap-2 text-xs font-bold uppercase text-slate-400">
              <span className="h-1.5 w-1.5 bg-primary" />
              SA 2.5 Standard
            </li>
            <li className="flex items-center gap-2 text-xs font-bold uppercase text-slate-400">
              <span className="h-1.5 w-1.5 bg-primary" />
              Profile Verification
            </li>
          </ul>
        </div>
        <div className="flex flex-col justify-between bg-primary-container p-8 text-white">
          <div>
            <span className="material-symbols-outlined mb-4 text-4xl text-blue-400">shield</span>
            <h4 className="mb-4 font-label-bold text-lg uppercase">Electro Galvanized</h4>
            <p className="mb-6 text-sm leading-relaxed text-on-primary-container">
              Electrolytic application of zinc layer for superior corrosion resistance and a uniform aesthetic finish.
            </p>
          </div>
          <ul className="space-y-2 border-t border-white/10 pt-6">
            <li className="flex items-center gap-2 text-xs font-bold uppercase text-blue-300">
              <span className="h-1.5 w-1.5 bg-blue-400" />
              ASTM B633 Compliant
            </li>
            <li className="flex items-center gap-2 text-xs font-bold uppercase text-blue-300">
              <span className="h-1.5 w-1.5 bg-blue-400" />
              Salt Spray Tested
            </li>
          </ul>
        </div>
        <div className="flex flex-col justify-between border border-slate-200 bg-white p-8">
          <div>
            <span className="material-symbols-outlined mb-4 text-4xl text-[#002D62]">format_paint</span>
            <h4 className="mb-4 font-label-bold text-lg uppercase text-primary">Powder Coating</h4>
            <p className="mb-6 text-sm leading-relaxed text-secondary">
              Advanced electrostatic application of polymer powders, cured to create a hard finish tougher than
              conventional paint.
            </p>
          </div>
          <ul className="space-y-2 border-t border-slate-100 pt-6">
            <li className="flex items-center gap-2 text-xs font-bold uppercase text-slate-400">
              <span className="h-1.5 w-1.5 bg-primary" />
              RAL Color Matching
            </li>
            <li className="flex items-center gap-2 text-xs font-bold uppercase text-slate-400">
              <span className="h-1.5 w-1.5 bg-primary" />
              UV Resistance
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
