import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { homeViewport } from '@/lib/homeMotion'

export function HomeFooter() {
  return (
    <motion.footer
      className="border-t border-slate-200 bg-slate-50"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={homeViewport}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-12 px-8 py-16 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="mb-6 text-lg font-bold text-[#002D62]">IndustrialSteel</div>
          <p className="mb-6 text-sm leading-relaxed text-slate-500">
            Setting the global standard for high-performance metal manufacturing and precision engineering since 1974.
          </p>
          <div className="flex gap-4">
            <span className="material-symbols-outlined cursor-pointer text-slate-400 hover:text-primary">share</span>
            <span className="material-symbols-outlined cursor-pointer text-slate-400 hover:text-primary">public</span>
            <span className="material-symbols-outlined cursor-pointer text-slate-400 hover:text-primary">mail</span>
          </div>
        </div>
        <div>
          <h4 className="mb-6 font-label-bold text-xs uppercase text-primary">Navigation</h4>
          <ul className="space-y-4">
            <li>
              <Link
                to="/"
                className="text-sm text-slate-500 underline decoration-1 transition-all duration-300 hover:text-[#002D62]"
              >
                Solutions
              </Link>
            </li>
            <li>
              <Link
                to="/services"
                className="text-sm text-slate-500 underline decoration-1 transition-all duration-300 hover:text-[#002D62]"
              >
                Services
              </Link>
            </li>
            <li>
              <Link
                to="/production"
                className="text-sm text-slate-500 underline decoration-1 transition-all duration-300 hover:text-[#002D62]"
              >
                Facilities
              </Link>
            </li>
            <li>
              <Link
                to="/showcase"
                className="text-sm text-slate-500 underline decoration-1 transition-all duration-300 hover:text-[#002D62]"
              >
                Products
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className="text-sm text-slate-500 underline decoration-1 transition-all duration-300 hover:text-[#002D62]"
              >
                About
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="text-sm text-slate-500 underline decoration-1 transition-all duration-300 hover:text-[#002D62]"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="mb-6 font-label-bold text-xs uppercase text-primary">Resources</h4>
          <ul className="space-y-4">
            <li>
              <a className="text-sm text-slate-500 underline decoration-1 transition-all duration-300 hover:text-[#002D62]" href="#">
                Privacy Policy
              </a>
            </li>
            <li>
              <a className="text-sm text-slate-500 underline decoration-1 transition-all duration-300 hover:text-[#002D62]" href="#">
                Terms of Service
              </a>
            </li>
            <li>
              <a className="text-sm text-slate-500 underline decoration-1 transition-all duration-300 hover:text-[#002D62]" href="#">
                Compliance
              </a>
            </li>
            <li>
              <a className="text-sm text-slate-500 underline decoration-1 transition-all duration-300 hover:text-[#002D62]" href="#">
                Global Offices
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="mb-6 font-label-bold text-xs uppercase text-primary">Contact Us</h4>
          <p className="mb-4 text-sm leading-relaxed text-slate-500">
            1200 Manufacturing Way
            <br />
            Industrial District, PA 19104
          </p>
          <p className="mb-1 text-sm font-semibold text-slate-500">T: +1 (555) 482-0192</p>
          <p className="text-sm font-semibold text-slate-500">E: engineering@industrialsteel.com</p>
        </div>
      </div>
      <div className="mx-auto max-w-[1280px] border-t border-slate-200 px-8 py-8">
        <p className="text-center text-xs text-slate-400">
          © 2024 IndustrialSteel Manufacturing. All rights reserved.
        </p>
      </div>
    </motion.footer>
  )
}
