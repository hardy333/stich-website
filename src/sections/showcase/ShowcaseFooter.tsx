import { Link } from 'react-router-dom'

export function ShowcaseFooter() {
  return (
    <footer className="w-full border-t border-slate-200 bg-slate-50">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-12 px-8 py-16 font-['Inter'] text-sm leading-relaxed md:grid-cols-4">
        <div>
          <div className="mb-6 text-lg font-bold uppercase text-[#002D62]">IndustrialSteel</div>
          <p className="mb-6 text-slate-500">
            Global leaders in high-performance structural manufacturing and metallurgical innovation.
          </p>
        </div>
        <div>
          <h4 className="mb-6 font-bold uppercase tracking-wider text-[#002D62]">Solutions</h4>
          <ul className="space-y-4">
            <li>
              <a className="text-slate-500 underline decoration-1 transition-all duration-300 hover:text-[#002D62]" href="#">
                Privacy Policy
              </a>
            </li>
            <li>
              <a className="text-slate-500 underline decoration-1 transition-all duration-300 hover:text-[#002D62]" href="#">
                Terms of Service
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="mb-6 font-bold uppercase tracking-wider text-[#002D62]">Resources</h4>
          <ul className="space-y-4">
            <li>
              <a className="text-slate-500 underline decoration-1 transition-all duration-300 hover:text-[#002D62]" href="#">
                Compliance
              </a>
            </li>
            <li>
              <a className="text-slate-500 underline decoration-1 transition-all duration-300 hover:text-[#002D62]" href="#">
                Global Offices
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="mb-6 font-bold uppercase tracking-wider text-[#002D62]">Contact</h4>
          <Link className="text-slate-500 underline decoration-1 transition-all duration-300 hover:text-[#002D62]" to="/contact">
            Contact Us
          </Link>
          <div className="mt-8 flex gap-4">
            <span className="material-symbols-outlined text-slate-400">language</span>
            <span className="material-symbols-outlined text-slate-400">shield</span>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-[1280px] border-t border-slate-200 px-8 py-8">
        <p className="text-center text-xs uppercase tracking-widest text-slate-500 md:text-left">
          © 2024 IndustrialSteel Manufacturing. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
