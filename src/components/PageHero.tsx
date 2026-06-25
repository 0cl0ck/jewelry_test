import type { ReactNode } from 'react'

/* Shared editorial hero for the inner pages. */
export default function PageHero({
  eyebrow,
  children,
  lead,
}: {
  eyebrow: string
  children: ReactNode
  lead?: string
}) {
  return (
    <section className="mx-auto max-w-[1400px] px-6 pt-20 pb-14 md:px-10 md:pt-28 md:pb-20 lg:px-12">
      <p className="reveal text-[11px] uppercase tracking-[0.3em] text-[#FBFF8D]/80">
        {eyebrow}
      </p>
      <h1
        className="reveal mt-5 font-serif uppercase leading-[0.92] text-white"
        style={{ fontSize: 'clamp(2.6rem, 6vw, 5.5rem)' }}
      >
        {children}
      </h1>
      {lead && (
        <p className="reveal mt-7 max-w-[520px] text-[14px] leading-relaxed text-white/55">
          {lead}
        </p>
      )}
    </section>
  )
}
