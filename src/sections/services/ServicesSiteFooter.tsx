export function ServicesSiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-12 px-8 py-16 font-['Inter'] text-sm leading-relaxed md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="mb-6 text-lg font-bold text-[#002D62]">IndustrialSteel</div>
          <p className="mb-6 text-slate-500">
            Engineered for the future of industrial infrastructure and precision manufacturing.
          </p>
          <div className="flex space-x-4">
            <span className="material-symbols-outlined text-slate-400">precision_manufacturing</span>
            <span className="material-symbols-outlined text-slate-400">factory</span>
            <span className="material-symbols-outlined text-slate-400">engineering</span>
          </div>
        </div>
        <div>
          <h4 className="mb-6 font-bold uppercase tracking-wider text-[#002D62]">Solutions</h4>
          <ul className="space-y-4 text-slate-500">
            <li>
              <a className="transition-colors hover:text-[#002D62]" href="#">
                Aerospace
              </a>
            </li>
            <li>
              <a className="transition-colors hover:text-[#002D62]" href="#">
                Energy &amp; Infrastructure
              </a>
            </li>
            <li>
              <a className="transition-colors hover:text-[#002D62]" href="#">
                Heavy Machinery
              </a>
            </li>
            <li>
              <a className="transition-colors hover:text-[#002D62]" href="#">
                Automotive
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="mb-6 font-bold uppercase tracking-wider text-[#002D62]">Quick Links</h4>
          <ul className="space-y-4 text-slate-500">
            <li>
              <a className="transition-colors hover:text-[#002D62]" href="#">
                Compliance
              </a>
            </li>
            <li>
              <a className="transition-colors hover:text-[#002D62]" href="#">
                Global Offices
              </a>
            </li>
            <li>
              <a className="transition-colors hover:text-[#002D62]" href="#">
                Contact Us
              </a>
            </li>
            <li>
              <a className="transition-colors hover:text-[#002D62]" href="#">
                Sustainability
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="mb-6 font-bold uppercase tracking-wider text-[#002D62]">Contact</h4>
          <ul className="space-y-4 text-slate-500">
            <li className="flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">mail</span> sales@industrialsteel.com
            </li>
            <li className="flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">phone</span> +1 (800) STEEL-MFG
            </li>
            <li className="flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">location_on</span> 100 Foundry Way, Sheffield, UK
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-4 border-t border-slate-200 px-8 py-8 text-xs uppercase tracking-widest text-slate-400 md:flex-row">
        <p>© 2024 IndustrialSteel Manufacturing. All rights reserved.</p>
        <div className="flex space-x-8">
          <a className="hover:text-[#002D62]" href="#">
            Privacy Policy
          </a>
          <a className="hover:text-[#002D62]" href="#">
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  )
}
