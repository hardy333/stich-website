import { Link } from 'react-router-dom'

export type NavActive =
  | 'solutions'
  | 'services'
  | 'facilities'
  | 'showcase'
  | 'about'
  | 'contact'

const linkBase =
  'whitespace-nowrap px-2 py-2 text-[11px] font-bold uppercase tracking-tight transition-colors duration-200 sm:px-3 sm:text-xs lg:px-4'

function navClass(active: boolean) {
  return active
    ? `${linkBase} border-b-2 border-[#002D62] pb-1 text-[#002D62]`
    : `${linkBase} text-slate-600 hover:text-[#002D62]`
}

export function SiteHeader({ activeItem }: { activeItem: NavActive }) {
  return (
    <nav className="fixed top-0 z-50 w-full border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-20 max-w-[1280px] items-center justify-between gap-2 px-4 sm:px-8">
        <Link to="/" className="shrink-0 text-lg font-black tracking-tighter text-[#002D62] sm:text-xl">
          IndustrialSteel
        </Link>
        <div className="hidden min-w-0 flex-1 flex-wrap items-center justify-end gap-x-1 gap-y-1 md:flex lg:justify-center">
          <Link to="/" className={navClass(activeItem === 'solutions')}>
            Solutions
          </Link>
          <Link to="/services" className={navClass(activeItem === 'services')}>
            Services
          </Link>
          <Link to="/production" className={navClass(activeItem === 'facilities')}>
            Facilities
          </Link>
          <Link to="/showcase" className={navClass(activeItem === 'showcase')}>
            Products
          </Link>
          <Link to="/about" className={navClass(activeItem === 'about')}>
            About
          </Link>
          <Link to="/contact" className={navClass(activeItem === 'contact')}>
            Contact
          </Link>
        </div>
        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          <button
            type="button"
            className="material-symbols-outlined hidden text-on-surface-variant sm:inline"
            aria-label="Search"
          >
            search
          </button>
          <Link
            to="/contact"
            className="bg-primary-container px-4 py-2.5 text-[10px] font-bold uppercase tracking-wider text-white transition-opacity active:opacity-80 sm:px-6 sm:text-xs"
          >
            Request Quote
          </Link>
        </div>
      </div>
    </nav>
  )
}
