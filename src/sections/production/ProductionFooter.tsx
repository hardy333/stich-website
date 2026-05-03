import { Link } from 'react-router-dom'

export function ProductionFooter() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-12 px-8 py-16 md:grid-cols-4">
        <div>
          <div className="mb-6 text-lg font-bold text-[#002D62]">IndustrialSteel</div>
          <p className="font-['Inter'] text-sm leading-relaxed text-slate-500">
            Engineered for integrity. Built for the future. Leading global provider of structural manufacturing
            solutions.
          </p>
        </div>
        <div>
          <h5 className="mb-6 font-label-bold uppercase text-on-surface">Capabilities</h5>
          <ul className="space-y-4">
            <li>
              <Link className="font-['Inter'] text-sm text-slate-500 transition-colors hover:text-[#002D62]" to="/services">
                CNC Machining
              </Link>
            </li>
            <li>
              <a className="font-['Inter'] text-sm text-slate-500 transition-colors hover:text-[#002D62]" href="#">
                Heavy Forging
              </a>
            </li>
            <li>
              <a className="font-['Inter'] text-sm text-slate-500 transition-colors hover:text-[#002D62]" href="#">
                Surface Coating
              </a>
            </li>
            <li>
              <a className="font-['Inter'] text-sm text-slate-500 transition-colors hover:text-[#002D62]" href="#">
                Metallurgical Testing
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h5 className="mb-6 font-label-bold uppercase text-on-surface">Company</h5>
          <ul className="space-y-4">
            <li>
              <a className="font-['Inter'] text-sm text-slate-500 transition-colors hover:text-[#002D62]" href="#">
                Sustainability
              </a>
            </li>
            <li>
              <a className="font-['Inter'] text-sm text-slate-500 transition-colors hover:text-[#002D62]" href="#">
                Global Offices
              </a>
            </li>
            <li>
              <a className="font-['Inter'] text-sm text-slate-500 transition-colors hover:text-[#002D62]" href="#">
                Compliance
              </a>
            </li>
            <li>
              <Link className="font-['Inter'] text-sm text-slate-500 transition-colors hover:text-[#002D62]" to="/contact">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h5 className="mb-6 font-label-bold uppercase text-on-surface">Legal</h5>
          <ul className="space-y-4">
            <li>
              <a className="font-['Inter'] text-sm text-slate-500 transition-colors hover:text-[#002D62]" href="#">
                Privacy Policy
              </a>
            </li>
            <li>
              <a className="font-['Inter'] text-sm text-slate-500 transition-colors hover:text-[#002D62]" href="#">
                Terms of Service
              </a>
            </li>
          </ul>
          <p className="mt-8 font-['Inter'] text-xs text-slate-400">
            © 2024 IndustrialSteel Manufacturing. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
