import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { homeViewport } from '@/lib/homeMotion'

export function AboutFooter() {
  return (
    <motion.footer
      className="w-full border-t border-slate-200 bg-slate-50"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={homeViewport}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-12 px-8 py-16 md:grid-cols-4">
        <div>
          <div className="mb-6 text-lg font-bold text-[#002D62]">IndustrialSteel</div>
          <p className="font-['Inter'] text-sm leading-relaxed text-slate-500">
            Advancing structural possibilities through precision manufacturing and engineering excellence since 1974.
          </p>
        </div>
        <div>
          <h4 className="mb-6 font-label-bold uppercase text-label-bold text-[#002D62]">Resources</h4>
          <ul className="space-y-3">
            <li>
              <Link className="font-['Inter'] text-sm text-slate-500 underline decoration-1 transition-all duration-300 hover:text-[#002D62]" to="/services">
                Technical Specs
              </Link>
            </li>
            <li>
              <a className="font-['Inter'] text-sm text-slate-500 underline decoration-1 transition-all duration-300 hover:text-[#002D62]" href="#">
                Compliance
              </a>
            </li>
            <li>
              <a className="font-['Inter'] text-sm text-slate-500 underline decoration-1 transition-all duration-300 hover:text-[#002D62]" href="#">
                Global Offices
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="mb-6 font-label-bold uppercase text-label-bold text-[#002D62]">Company</h4>
          <ul className="space-y-3">
            <li>
              <Link className="font-['Inter'] text-sm font-medium text-[#002D62] transition-all duration-300" to="/about">
                About Us
              </Link>
            </li>
            <li>
              <a className="font-['Inter'] text-sm text-slate-500 underline decoration-1 transition-all duration-300 hover:text-[#002D62]" href="#">
                Sustainability
              </a>
            </li>
            <li>
              <a className="font-['Inter'] text-sm text-slate-500 underline decoration-1 transition-all duration-300 hover:text-[#002D62]" href="#">
                Careers
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="mb-6 font-label-bold uppercase text-label-bold text-[#002D62]">Legal</h4>
          <ul className="space-y-3">
            <li>
              <a className="font-['Inter'] text-sm text-slate-500 underline decoration-1 transition-all duration-300 hover:text-[#002D62]" href="#">
                Privacy Policy
              </a>
            </li>
            <li>
              <a className="font-['Inter'] text-sm text-slate-500 underline decoration-1 transition-all duration-300 hover:text-[#002D62]" href="#">
                Terms of Service
              </a>
            </li>
            <li>
              <Link className="font-['Inter'] text-sm text-slate-500 underline decoration-1 transition-all duration-300 hover:text-[#002D62]" to="/contact">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto max-w-[1280px] border-t border-slate-200 px-8 py-8">
        <p className="text-center font-['Inter'] text-sm text-slate-500 md:text-left">
          © 2024 IndustrialSteel Manufacturing. All rights reserved.
        </p>
      </div>
    </motion.footer>
  )
}
