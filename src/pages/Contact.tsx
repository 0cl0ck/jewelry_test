import { useState } from 'react'
import type { FormEvent } from 'react'
import { Check, Clock, Instagram, Mail, Truck } from 'lucide-react'
import PageLayout from '../components/PageLayout'
import PageHero from '../components/PageHero'
import { EMAIL, INSTAGRAM, INSTAGRAM_URL } from '../lib/site'

const SUBJECTS = [
  'Une pièce de la collection',
  'Commande sur mesure',
  'Suivi de ma commande',
  'Livraison & retours',
  'Presse & partenariats',
  'Autre',
]

const inputClass =
  'w-full bg-transparent border-b border-white/20 py-3 text-[15px] text-white placeholder-white/30 outline-none transition-colors focus:border-[#FBFF8D]'

const labelClass = 'text-[11px] uppercase tracking-[0.18em] text-white/40'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState(SUBJECTS[0])
  const [message, setMessage] = useState('')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  const reset = () => {
    setSent(false)
    setName('')
    setEmail('')
    setSubject(SUBJECTS[0])
    setMessage('')
  }

  return (
    <PageLayout>
      <PageHero
        eyebrow="Contact"
        lead="Une commande, une question, une idée de pièce ? Écrivez-nous — nous répondons à chaque message sous 48 heures."
      >
        Prenons
        <br />
        <span className="italic text-[#FBFF8D]">le temps</span>
      </PageHero>

      <section className="mx-auto max-w-[1400px] px-6 pb-24 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1.2fr_0.8fr]">
          {/* Form */}
          <div>
            {sent ? (
              <div className="flex flex-col items-start gap-5 border border-[#FBFF8D]/40 p-10">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FBFF8D] text-[#020202]">
                  <Check size={22} strokeWidth={2} />
                </span>
                <h2 className="font-serif text-[28px] text-white">Message envoyé</h2>
                <p className="max-w-[420px] text-[14px] leading-relaxed text-white/55">
                  Merci {name ? name.split(' ')[0] : ''}, votre message est bien parti.
                  Notre atelier vous répondra personnellement sous 48 heures.
                </p>
                <button
                  type="button"
                  onClick={reset}
                  className="mt-2 text-[12px] uppercase tracking-[0.18em] text-[#FBFF8D] transition-colors hover:text-white"
                >
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-8">
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                  <label className="flex flex-col gap-2">
                    <span className={labelClass}>Nom</span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Camille Laurent"
                      className={inputClass}
                    />
                  </label>
                  <label className="flex flex-col gap-2">
                    <span className={labelClass}>Email</span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="vous@exemple.fr"
                      className={inputClass}
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-2">
                  <span className={labelClass}>Sujet</span>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className={`${inputClass} appearance-none`}
                  >
                    {SUBJECTS.map((s) => (
                      <option key={s} value={s} className="bg-[#020202] text-white">
                        {s}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-2">
                  <span className={labelClass}>Message</span>
                  <textarea
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Décrivez la pièce ou la demande qui vous amène…"
                    className={`${inputClass} resize-none`}
                  />
                </label>

                <button
                  type="submit"
                  className="h-[52px] w-full bg-[#FBFF8D] text-[12px] uppercase tracking-[0.18em] text-[#020202] transition-colors hover:bg-white sm:w-auto sm:px-12"
                >
                  Envoyer
                </button>
              </form>
            )}
          </div>

          {/* Details — online-only boutique */}
          <aside className="flex flex-col gap-9 lg:border-l lg:border-white/10 lg:pl-16">
            <div className="flex items-start gap-4">
              <Mail size={18} strokeWidth={1.5} className="mt-1 text-[#FBFF8D]" />
              <div>
                <p className={labelClass}>Email</p>
                <a
                  href={`mailto:${EMAIL}`}
                  className="mt-2 block text-[14px] text-white/70 transition-colors hover:text-[#FBFF8D]"
                >
                  {EMAIL}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Clock size={18} strokeWidth={1.5} className="mt-1 text-[#FBFF8D]" />
              <div>
                <p className={labelClass}>Réponse</p>
                <p className="mt-2 text-[14px] leading-relaxed text-white/70">
                  Sous 48 h, du lundi au vendredi.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Instagram size={18} strokeWidth={1.5} className="mt-1 text-[#FBFF8D]" />
              <div>
                <p className={labelClass}>Instagram</p>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 block text-[14px] text-white/70 transition-colors hover:text-[#FBFF8D]"
                >
                  @{INSTAGRAM}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Truck size={18} strokeWidth={1.5} className="mt-1 text-[#FBFF8D]" />
              <div>
                <p className={labelClass}>Livraison &amp; retours</p>
                <p className="mt-2 text-[14px] leading-relaxed text-white/70">
                  Expédition assurée dans le monde entier.
                  <br />
                  Retours offerts sous 30 jours.
                </p>
              </div>
            </div>

            <p className="border-t border-white/10 pt-6 text-[12px] leading-relaxed text-white/40">
              Chaque pièce est façonnée à la main à Paris, puis expédiée dans un
              écrin signé L'Atelier Minuit.
            </p>
          </aside>
        </div>
      </section>
    </PageLayout>
  )
}
