import { Link } from 'react-router-dom'

export function ContactFooter() {
  return (
    <footer className="w-full border-t border-slate-200 bg-slate-50">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-12 px-8 py-16 md:grid-cols-4">
        <div className="space-y-4">
          <div className="text-lg font-bold text-[#002D62]">IndustrialSteel</div>
          <p className="font-['Inter'] text-sm leading-relaxed text-slate-500">
            Engineered for the future. Providing robust structural solutions for global infrastructure projects since
            1978.
          </p>
        </div>
        <div className="space-y-4">
          <h4 className="font-label-bold uppercase text-label-bold text-[#002D62]">Legal</h4>
          <nav className="flex flex-col gap-2">
            <a className="font-['Inter'] text-sm leading-relaxed text-slate-500 underline decoration-1 transition-all duration-300 hover:text-[#002D62]" href="#">
              Privacy Policy
            </a>
            <a className="font-['Inter'] text-sm leading-relaxed text-slate-500 underline decoration-1 transition-all duration-300 hover:text-[#002D62]" href="#">
              Terms of Service
            </a>
            <a className="font-['Inter'] text-sm leading-relaxed text-slate-500 underline decoration-1 transition-all duration-300 hover:text-[#002D62]" href="#">
              Compliance
            </a>
          </nav>
        </div>
        <div className="space-y-4">
          <h4 className="font-label-bold uppercase text-label-bold text-[#002D62]">Navigation</h4>
          <nav className="flex flex-col gap-2">
            <a className="font-['Inter'] text-sm leading-relaxed text-slate-500 underline decoration-1 transition-all duration-300 hover:text-[#002D62]" href="#">
              Global Offices
            </a>
            <Link className="font-['Inter'] text-sm font-medium text-[#002D62] transition-all duration-300" to="/contact">
              Contact Us
            </Link>
          </nav>
        </div>
        <div className="space-y-4">
          <h4 className="font-label-bold uppercase text-label-bold text-[#002D62]">Updates</h4>
          <div className="flex flex-col gap-4">
            <p className="font-['Inter'] text-sm text-slate-500">Subscribe to our technical briefing.</p>
            <div className="flex">
              <input
                className="w-full border border-slate-200 bg-white px-3 py-2 text-sm outline-none"
                placeholder="Email Address"
                type="email"
              />
              <button type="button" className="bg-[#002D62] px-4 py-2 text-white">
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-[1280px] px-8 pb-8 text-center md:text-left">
        <p className="font-['Inter'] text-sm leading-relaxed text-slate-500">
          © 2024 IndustrialSteel Manufacturing. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
