import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageLayout from '../components/PageLayout'
import PageHero from '../components/PageHero'
import { ASSETS } from '../lib/site'

const TIMELINE = [
  {
    year: '2019',
    title: 'Une obsession',
    text: "L'Atelier Minuit naît d'un refus : celui du bijou jetable, produit en série et oublié en une saison.",
  },
  {
    year: '2021',
    title: 'Le premier atelier',
    text: 'Un établi, quelques outils, et la décision de tout faire à la main, à Paris.',
  },
  {
    year: '2023',
    title: 'La série « Sculpté »',
    text: 'Notre signature : des volumes pleins, des matières brutes, des pièces qui se portent comme des manifestes.',
  },
  {
    year: '2026',
    title: 'Sur mesure',
    text: "L'atelier ouvre la commande sur mesure en ligne — chaque client devient co-auteur de sa pièce.",
  },
]

const VALUES = [
  {
    title: 'Rareté',
    text: 'Des séries courtes, parfois uniques. Ce qui est rare se mérite et se garde.',
  },
  {
    title: 'Permanence',
    text: 'Des matériaux et des formes pensés pour traverser les décennies, pas les saisons.',
  },
  {
    title: 'Transparence',
    text: "Origine des pierres, heures de travail, prix juste : rien n'est caché.",
  },
]

export default function Histoire() {
  return (
    <PageLayout>
      <PageHero
        eyebrow="Notre histoire"
        lead="Une maison jeune, une exigence ancienne. Voici comment L'Atelier Minuit est né, et ce qui le tient debout."
      >
        Né d'une
        <br />
        <span className="italic text-[#FBFF8D]">obsession du détail</span>
      </PageHero>

      {/* Intro + image */}
      <section className="mx-auto max-w-[1400px] px-6 pb-20 md:px-10 md:pb-28 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="font-serif text-[30px] leading-tight text-white md:text-[38px]">
              Tout a commencé par un bijou que l'on ne voulait pas jeter
            </h2>
            <p className="mt-6 text-[14px] leading-relaxed text-white/55">
              Nous étions fatigués des objets sans mémoire — beaux le jour de l'achat,
              invisibles six mois plus tard. Nous voulions l'inverse : des pièces qui
              vieillissent bien, que l'on remarque parce qu'on les a longtemps portées.
            </p>
            <p className="mt-4 text-[14px] leading-relaxed text-white/55">
              De ce refus est née une méthode : peu de pièces, beaucoup de soin. Des
              matières que l'on peut nommer, un geste que l'on peut raconter, un prix
              que l'on peut expliquer.
            </p>
          </div>
          <div className="overflow-hidden rounded-sm">
            <img
              src={ASSETS.earrings}
              alt="Création signée L'Atelier Minuit"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="border-t border-white/10 bg-white/[0.015]">
        <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28 lg:px-12">
          <h2 className="font-serif text-[28px] text-white md:text-[34px]">Repères</h2>
          <div className="mt-12 flex flex-col">
            {TIMELINE.map((item) => (
              <div
                key={item.year}
                className="grid grid-cols-1 gap-3 border-t border-white/10 py-8 sm:grid-cols-[120px_1fr] sm:gap-10"
              >
                <span className="font-serif text-[28px] text-[#FBFF8D]">{item.year}</span>
                <div>
                  <h3 className="text-[15px] font-semibold uppercase tracking-[0.1em] text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-[560px] text-[13.5px] leading-relaxed text-white/55">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28 lg:px-12">
        <h2 className="font-serif text-[28px] text-white md:text-[34px]">
          Ce qui ne change pas
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-3">
          {VALUES.map((v) => (
            <div key={v.title} className="border-t border-[#FBFF8D]/40 pt-5">
              <h3 className="font-serif text-[22px] text-white">{v.title}</h3>
              <p className="mt-3 text-[13.5px] leading-relaxed text-white/55">{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1400px] flex-col items-start gap-6 px-6 py-16 md:flex-row md:items-center md:justify-between md:px-10 md:py-20 lg:px-12">
          <h2 className="font-serif text-[26px] leading-tight text-white md:text-[32px]">
            Découvrir comment naissent les pièces
          </h2>
          <Link
            to="/atelier"
            className="group inline-flex items-center gap-3 border border-[#FBFF8D]/60 px-7 py-4 text-[12px] uppercase tracking-[0.18em] text-[#FBFF8D] transition-colors hover:bg-[#FBFF8D] hover:text-[#020202]"
          >
            Découvrir l'atelier
            <ArrowRight
              size={16}
              strokeWidth={1.5}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </section>
    </PageLayout>
  )
}
