import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageLayout from '../components/PageLayout'
import PageHero from '../components/PageHero'
import { ASSETS } from '../lib/site'

const MATERIALS = [
  {
    name: 'Or blanc 18 carats',
    note: 'Rhodié à la main pour un éclat froid et durable.',
  },
  {
    name: 'Argent massif sterling',
    note: 'Argent 925 forgé en pièces sculpturales, jamais creuses.',
  },
  {
    name: 'Onyx & pierres brutes',
    note: 'Choisies pour leur matière, jamais pour leur perfection.',
  },
  {
    name: 'Saphirs taille émeraude',
    note: 'Facettés pour capter la lumière sous chaque angle.',
  },
]

const STEPS = [
  {
    n: '01',
    title: 'Dessin',
    text: 'Chaque pièce commence par un croquis à la main, puis un modèle en cire.',
  },
  {
    n: '02',
    title: 'Forge',
    text: 'Le métal est fondu, martelé et façonné — sans moule de série.',
  },
  {
    n: '03',
    title: 'Sertissage',
    text: 'Les pierres sont posées une à une, à la loupe, grain par grain.',
  },
  {
    n: '04',
    title: 'Patine & finition',
    text: 'Polissage, brossage ou patine : la dernière signature de la main.',
  },
]

export default function Atelier() {
  return (
    <PageLayout>
      <PageHero
        eyebrow="L'Atelier"
        lead="Un lieu, quelques mains, beaucoup de temps. Nous ne produisons pas des bijoux : nous les façonnons, une pièce après l'autre."
      >
        La main,
        <br />
        <span className="italic text-[#FBFF8D]">avant la machine</span>
      </PageHero>

      {/* Philosophy + image */}
      <section className="mx-auto max-w-[1400px] px-6 pb-20 md:px-10 md:pb-28 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          <div className="overflow-hidden rounded-sm">
            <img
              src={ASSETS.ring}
              alt="Bague façonnée à l'atelier"
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <h2 className="font-serif text-[30px] leading-tight text-white md:text-[38px]">
              Le luxe, c'est le temps qu'on accepte d'y mettre
            </h2>
            <p className="mt-6 text-[14px] leading-relaxed text-white/55">
              Là où l'industrie compresse, nous étirons. Chaque création passe entre
              les mains d'un seul artisan, du premier croquis à la dernière patine.
              Pas de chaîne, pas de cadence — seulement l'attention.
            </p>
            <p className="mt-4 text-[14px] leading-relaxed text-white/55">
              Cette lenteur est volontaire. Elle laisse au métal le temps de prendre
              forme, et à l'objet celui de devenir une pièce que l'on transmet plutôt
              qu'on remplace.
            </p>
          </div>
        </div>
      </section>

      {/* Materials */}
      <section className="border-t border-white/10 bg-white/[0.015]">
        <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28 lg:px-12">
          <div className="flex items-end justify-between gap-6">
            <h2 className="font-serif text-[28px] text-white md:text-[34px]">Matières</h2>
            <p className="hidden max-w-[300px] text-[12px] leading-relaxed text-white/40 sm:block">
              Choisies pour leur caractère, travaillées pour durer.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {MATERIALS.map((m) => (
              <div key={m.name} className="bg-[#020202] p-7">
                <h3 className="font-serif text-[20px] text-[#FBFF8D]">{m.name}</h3>
                <p className="mt-3 text-[12.5px] leading-relaxed text-white/50">
                  {m.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28 lg:px-12">
        <h2 className="font-serif text-[28px] text-white md:text-[34px]">
          Le processus
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s) => (
            <div key={s.n}>
              <span className="font-serif text-[40px] text-white/15">{s.n}</span>
              <h3 className="mt-2 text-[14px] font-semibold uppercase tracking-[0.12em] text-white">
                {s.title}
              </h3>
              <p className="mt-3 text-[13px] leading-relaxed text-white/50">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1400px] flex-col items-start gap-6 px-6 py-16 md:flex-row md:items-center md:justify-between md:px-10 md:py-20 lg:px-12">
          <h2 className="font-serif text-[26px] leading-tight text-white md:text-[32px]">
            Une pièce qui n'existe pas encore ?
          </h2>
          <Link
            to="/contact"
            className="group inline-flex items-center gap-3 border border-[#FBFF8D]/60 px-7 py-4 text-[12px] uppercase tracking-[0.18em] text-[#FBFF8D] transition-colors hover:bg-[#FBFF8D] hover:text-[#020202]"
          >
            Commander sur mesure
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
