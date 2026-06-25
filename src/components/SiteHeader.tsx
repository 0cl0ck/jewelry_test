import { Link, NavLink } from 'react-router-dom'
import { ShoppingBag, User } from 'lucide-react'
import BrandCrest from './BrandCrest'
import { BRAND, NAV } from '../lib/site'

/* Sticky header shared by the inner pages (crest + nav + account/bag). */
export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#020202]/80 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-6 md:px-10 lg:px-12">
        <Link to="/" aria-label="Accueil" className="group flex items-center gap-3">
          <BrandCrest size={32} />
          <span className="hidden text-[11px] uppercase tracking-[0.25em] text-white/70 transition-colors group-hover:text-white md:block">
            {BRAND}
          </span>
        </Link>

        <nav className="flex items-center gap-4 text-[12px] text-white/70 sm:gap-7 sm:text-[13px]">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                [
                  'relative whitespace-nowrap transition-transform duration-300 hover:scale-105 hover:text-white',
                  "after:absolute after:left-0 after:-bottom-1 after:h-px after:bg-[#FBFF8D] after:transition-[width] after:duration-300 after:content-['']",
                  isActive ? 'text-white after:w-full' : 'after:w-0 hover:after:w-full',
                ].join(' ')
              }
            >
              {item.label}
            </NavLink>
          ))}

          <span className="hidden h-4 w-px bg-white/20 sm:block" />

          <button
            type="button"
            aria-label="Compte"
            className="hidden transition-transform duration-300 hover:scale-105 hover:text-white sm:block"
          >
            <User size={18} strokeWidth={1.5} />
          </button>

          <Link
            to="/"
            aria-label="Panier atelier"
            className="relative transition-transform duration-300 hover:scale-105 hover:text-white"
          >
            <ShoppingBag size={18} strokeWidth={1.5} />
            <span className="absolute -top-1 -right-1 h-[6.5px] w-[6.5px] animate-pulse rounded-full bg-[#FBFF8D]" />
          </Link>
        </nav>
      </div>
    </header>
  )
}
