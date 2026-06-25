import { Link } from 'react-router-dom'
import BrandCrest from './BrandCrest'
import { BRAND, CREDIT, EMAIL, INSTAGRAM, INSTAGRAM_URL, NAV } from '../lib/site'

/* Footer shared by the inner pages. */
export default function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/10 bg-[#020202]">
      <div className="mx-auto max-w-[1400px] px-6 py-14 md:px-10 lg:px-12">
        <ul className="mb-12 grid grid-cols-1 gap-6 border-b border-white/10 pb-10 text-[12px] text-white/50 sm:grid-cols-3">
          <li>
            <span className="block uppercase tracking-[0.18em] text-white/30">
              Livraison offerte
            </span>
            <span className="mt-1 block leading-relaxed">
              Expédition assurée et suivie à l'international.
            </span>
          </li>
          <li>
            <span className="block uppercase tracking-[0.18em] text-white/30">
              Retours sous 30 jours
            </span>
            <span className="mt-1 block leading-relaxed">
              Pièces reprises ou échangées sans frais.
            </span>
          </li>
          <li>
            <span className="block uppercase tracking-[0.18em] text-white/30">
              Paiement sécurisé
            </span>
            <span className="mt-1 block leading-relaxed">
              Transactions cryptées. Carte ou virement.
            </span>
          </li>
        </ul>

        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-[300px]">
            <Link to="/" className="flex items-center gap-3">
              <BrandCrest size={30} />
              <span className="text-[11px] uppercase tracking-[0.25em] text-white/70">
                {BRAND}
              </span>
            </Link>
            <p className="mt-5 text-[12px] leading-relaxed text-white/40">
              Joaillerie contemporaine forgée à la main. Des pièces pensées pour durer
              plus longtemps que les tendances, expédiées avec soin chez vous.
            </p>
          </div>

          <nav className="flex flex-col gap-3 text-[13px] text-white/60">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="w-fit transition-colors hover:text-[#FBFF8D]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="text-[12px] leading-relaxed text-white/40">
            <p className="uppercase tracking-[0.18em] text-white/30">Contact</p>
            <a
              href={`mailto:${EMAIL}`}
              className="mt-2 block transition-colors hover:text-[#FBFF8D]"
            >
              {EMAIL}
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-2 block transition-colors hover:text-[#FBFF8D]"
            >
              Instagram @{INSTAGRAM}
            </a>
            <p className="mt-3 text-white/30">Façonné à la main à Paris</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-[11px] text-white/30 sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {year} {BRAND}. Tous droits réservés.
          </span>
          <span className="uppercase tracking-[0.2em]">{CREDIT}</span>
        </div>
      </div>
    </footer>
  )
}
