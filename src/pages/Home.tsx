import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Menu, Minus, Plus, ShoppingBag, User, X } from 'lucide-react'
import BrandCrest from '../components/BrandCrest'
import { ASSETS, BRAND, NAV } from '../lib/site'

const TOTAL_FRAMES = 480

/* Linear interpolation helper */
const lerp = (current: number, target: number, factor: number) =>
  current + (target - current) * factor

/* Clamp a value to a range */
const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value))

export default function Home() {
  /* Only `progress` and `quantity` are React state — everything else
     that animates lives in refs to avoid per-frame re-renders. */
  const [progress, setProgress] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [menuOpen, setMenuOpen] = useState(false)

  /* Scroll smoothing refs */
  const targetScrollFractionRef = useRef(0)
  const currentScrollFractionRef = useRef(0)

  /* Video scrub refs */
  const targetVideoRatioRef = useRef(0)
  const currentVideoTimeRef = useRef(0)
  const targetVideoSecondRatioRef = useRef(0)
  const currentVideoSecondTimeRef = useRef(0)

  /* JPG frame-sequence refs (kept for fidelity with the fallback rig) */
  const targetFrameRef = useRef(1)
  const currentFrameRef = useRef(1)

  /* DOM refs */
  const videoOneRef = useRef<HTMLVideoElement>(null)
  const videoTwoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rafRef = useRef<number>(0)

  /* ---------------------------------------------------------------- */
  /*  Scroll listener — store the clamped scroll fraction as a target  */
  /* ---------------------------------------------------------------- */
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const max =
        document.documentElement.scrollHeight - document.documentElement.clientHeight
      const fraction = max > 0 ? scrollTop / max : 0
      targetScrollFractionRef.current = clamp(fraction, 0, 1)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    const timeout = window.setTimeout(handleScroll, 500)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.clearTimeout(timeout)
    }
  }, [])

  /* ---------------------------------------------------------------- */
  /*  requestAnimationFrame loop — the double-lerp animation engine     */
  /* ---------------------------------------------------------------- */
  useEffect(() => {
    /* Issue a seek only when the browser isn't mid-paint on the
       previous one, otherwise scrubbing stutters. */
    const scrubVideo = (
      video: HTMLVideoElement | null,
      currentTimeRef: React.RefObject<number>,
      targetRatio: number,
    ) => {
      if (!video) return
      const duration = video.duration
      if (!duration || Number.isNaN(duration)) return
      const targetTime = clamp(targetRatio, 0, 1) * duration
      currentTimeRef.current = lerp(currentTimeRef.current, targetTime, 0.08)
      if (!video.seeking) {
        video.currentTime = currentTimeRef.current
      }
    }

    const smoothUpdate = () => {
      /* 1. Lerp the scroll fraction toward its target (cinematic catch-up) */
      const target = targetScrollFractionRef.current
      let current = lerp(currentScrollFractionRef.current, target, 0.05)
      if (Math.abs(target - current) < 0.0001) current = target
      currentScrollFractionRef.current = current
      setProgress(current)

      /* 2. Map the active progress to the four scroll phases */
      const p = current
      let videoOneRatio = 0
      let videoTwoRatio = 0
      let frame = 1

      if (p <= 0.4) {
        const ratio = p / 0.4
        videoOneRatio = ratio
        videoTwoRatio = 0
        frame = 1 + ratio * 239
      } else if (p <= 0.5) {
        videoOneRatio = 1.0
        videoTwoRatio = 0
        frame = 240
      } else if (p <= 0.9) {
        const ratio = (p - 0.5) / 0.4
        videoOneRatio = 1.0
        videoTwoRatio = ratio
        frame = 241 + ratio * 239
      } else {
        videoOneRatio = 1.0
        videoTwoRatio = 1.0
        frame = 480
      }

      targetVideoRatioRef.current = videoOneRatio
      targetVideoSecondRatioRef.current = videoTwoRatio
      targetFrameRef.current = frame

      /* 3. Scrub both videos toward their target time */
      scrubVideo(videoOneRef.current, currentVideoTimeRef, targetVideoRatioRef.current)
      scrubVideo(
        videoTwoRef.current,
        currentVideoSecondTimeRef,
        targetVideoSecondRatioRef.current,
      )

      /* 4. Lerp the frame index (unused visually, kept for the rig) */
      currentFrameRef.current = clamp(
        lerp(currentFrameRef.current, targetFrameRef.current, 0.08),
        1,
        TOTAL_FRAMES,
      )

      /* 5. Re-request */
      rafRef.current = requestAnimationFrame(smoothUpdate)
    }

    rafRef.current = requestAnimationFrame(smoothUpdate)
    return () => cancelAnimationFrame(rafRef.current)
  }, [])

  /* ---------------------------------------------------------------- */
  /*  Dynamic product data driven by scroll progress                   */
  /* ---------------------------------------------------------------- */
  const isSecondCard = progress >= 0.9
  const isPanelOpen = (progress >= 0.4 && progress < 0.5) || progress >= 0.9

  const product = isSecondCard
    ? {
        category: 'Édition Atelier Essentielle',
        title: 'Bague Sculpture en Argent Sterling',
        price: 1350,
        image: ASSETS.ring,
        description:
          'Un ruban continu d’argent massif sterling, plié à la main en un seul geste sculptural. Ni pierre, ni fermoir — seulement la forme, la masse et la mémoire de la main qui l’a façonné.',
      }
    : {
        category: 'Boucles d’Oreilles Fines Aura',
        title: 'Or Blanc 18 Carats & Saphir Rose',
        price: 1850,
        image: ASSETS.earrings,
        description:
          'Des gouttes de saphir rose facettées suspendues à un fil d’or blanc d’une extrême finesse — conçues pour capter la lumière sous tous les angles, en apesanteur sur la peau.',
      }

  /* Reset quantity whenever the active product changes */
  useEffect(() => {
    setQuantity(1)
  }, [product.title])

  /* ---------------------------------------------------------------- */
  /*  Smooth-scroll helpers                                             */
  /* ---------------------------------------------------------------- */
  const scrollToFraction = (fraction: number) => {
    const max =
      document.documentElement.scrollHeight - document.documentElement.clientHeight
    window.scrollTo({ top: fraction * max, behavior: 'smooth' })
  }

  const scrollToBottom = () => {
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: 'smooth',
    })
  }

  /* ---------------------------------------------------------------- */
  /*  Stagger helper — melts an element upward and blurs it away        */
  /* ---------------------------------------------------------------- */
  const getStaggerStyle = (start: number, end: number): CSSProperties => {
    const ratio = clamp((progress - start) / (end - start), 0, 1)
    const opacity = 1 - ratio
    return {
      opacity,
      transform: `translateY(${-75 * ratio}px)`,
      filter: `blur(${ratio * 16}px)`,
      willChange: 'opacity, transform, filter',
      transition:
        'opacity 0.35s cubic-bezier(0.16,1,0.3,1), transform 0.35s cubic-bezier(0.16,1,0.3,1), filter 0.35s cubic-bezier(0.16,1,0.3,1)',
      pointerEvents: opacity < 0.15 ? 'none' : 'auto',
    }
  }

  return (
    <div className="relative h-[650vh] bg-[#020202] overflow-x-hidden antialiased font-sans text-white">
      {/* ============================================================ */}
      {/*  1. Fixed background video stage                              */}
      {/* ============================================================ */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <video
          ref={videoOneRef}
          src={ASSETS.videoOne}
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out"
          style={{ opacity: progress < 0.48 ? 0.85 : 0 }}
        />
        <video
          ref={videoTwoRef}
          src={ASSETS.videoTwo}
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out"
          style={{ opacity: progress >= 0.48 ? 0.85 : 0 }}
        />

        {/* Hidden canvas kept in the DOM (fallback frame rig) */}
        <canvas ref={canvasRef} style={{ display: 'none' }} />

        {/* Gradient overlays for typographic contrast */}
        <div className="absolute top-0 left-0 w-full h-44 bg-gradient-to-b from-black/85 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-56 bg-gradient-to-t from-black/90 to-transparent" />
        <div className="hidden lg:block absolute top-0 left-0 h-full w-1/2 bg-gradient-to-r from-black/40 to-transparent" />
      </div>

      {/* ============================================================ */}
      {/*  2. Top progress bar                                          */}
      {/* ============================================================ */}
      <div
        className="fixed top-0 left-0 h-[2.5px] bg-[#FBFF8D] z-50 pointer-events-none transition-all duration-75"
        style={{ width: `${progress * 100}%` }}
      />

      {/* ============================================================ */}
      {/*  3. Editorial overlay                                         */}
      {/* ============================================================ */}
      <div
        className="fixed inset-0 z-10 flex flex-col justify-between p-6 md:p-10 lg:p-12"
        style={{
          pointerEvents: progress > 0.45 ? 'none' : undefined,
          visibility: progress >= 0.45 ? 'hidden' : 'visible',
        }}
      >
        {/* ---- Header ---- */}
        <header className="flex justify-between items-start">
          {/* Left column: credit + crest + sub-header */}
          <div className="flex flex-col gap-10">
            <div style={getStaggerStyle(0.0, 0.12)} className="flex flex-col gap-3">
              <span className="text-[9px] uppercase tracking-[0.25em] text-white/40">
                Créé par Opale Acquisition
              </span>
              <Link to="/" aria-label="Accueil">
                <BrandCrest />
              </Link>
            </div>
            <div style={getStaggerStyle(0.06, 0.18)} className="max-w-[260px]">
              <h3 className="font-semibold text-[12.5px] leading-snug tracking-[-0.03em]">
                Luxe Contemporain Pour Le
                <br />
                Minimaliste Exigeant
              </h3>
              <p className="mt-3 text-[11px] leading-relaxed text-white/50 max-w-[260px]">
                Des créations exclusives pensées pour les véritables esthètes. Nous ne
                fabriquons pas de simples ornements : nous façonnons des pièces faites
                pour durer et se transmettre.
              </p>
            </div>
          </div>

          {/* Right nav */}
          <nav
            style={getStaggerStyle(0.03, 0.15)}
            className="flex items-center gap-5 md:gap-8 text-[13px] text-white/70"
          >
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="relative hidden sm:inline-block transition-transform duration-300 hover:scale-105 hover:text-white after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-[#FBFF8D] after:transition-[width] after:duration-300 hover:after:w-full"
              >
                {item.label}
              </Link>
            ))}

            <span className="hidden sm:block h-4 w-px bg-white/20" />

            <button
              type="button"
              aria-label="Compte"
              className="hidden transition-transform duration-300 hover:scale-105 hover:text-white sm:block"
            >
              <User size={18} strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={scrollToBottom}
              aria-label="Panier atelier"
              className="relative transition-transform duration-300 hover:scale-105 hover:text-white"
            >
              <ShoppingBag size={18} strokeWidth={1.5} />
              <span className="absolute -top-1 -right-1 w-[6.5px] h-[6.5px] rounded-full bg-[#FBFF8D] animate-pulse" />
            </button>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Ouvrir le menu"
              className="transition-transform duration-300 hover:scale-105 hover:text-white sm:hidden"
            >
              <Menu size={20} strokeWidth={1.5} />
            </button>
          </nav>
        </header>

        {/* ---- Hero main ---- */}
        <main className="grid grid-cols-1 lg:grid-cols-12 items-end gap-10">
          {/* Left: headline + manifesto */}
          <div className="lg:col-span-7">
            <div
              id="sculpted-title"
              className="font-serif uppercase text-[#FBFF8D] leading-[0.88] mb-8"
              style={{ fontSize: 'clamp(2.5rem, 5.6vw, 7.5rem)' }}
            >
              <div style={getStaggerStyle(0.09, 0.2)}>
                <span className="italic">&nbsp;&nbsp;&nbsp;&nbsp;Sculpté</span>
              </div>
              <div style={getStaggerStyle(0.12, 0.23)}>Par Le Temps. Porté</div>
              <div style={getStaggerStyle(0.15, 0.26)}>
                Par <span className="italic">Vous</span>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <p
                style={getStaggerStyle(0.18, 0.29)}
                className="text-[11px] leading-relaxed text-white/50 max-w-[260px]"
              >
                Nous créons une joaillerie moderne qui s’exprime avec éloquence à
                travers le silence — la retenue comme ornement ultime.
              </p>
              <p
                style={getStaggerStyle(0.21, 0.32)}
                className="text-[11px] leading-relaxed text-white/50 max-w-[260px]"
              >
                Chaque pièce est un parti pris discret, porté au plus près du corps —
                un détail que l’on garde pour soi.
              </p>
            </div>
          </div>

        </main>

        {/* ---- Scroll indicator ---- */}
        <div
          style={getStaggerStyle(0.02, 0.12)}
          className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2"
        >
          <span className="text-[9px] uppercase tracking-[0.3em] text-white/40">
            Défiler
          </span>
          <span className="scroll-line block h-8 w-px bg-white/30" />
        </div>
      </div>

      {/* ============================================================ */}
      {/*  Mobile menu overlay                                          */}
      {/* ============================================================ */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 flex flex-col bg-[#020202] p-6 sm:hidden">
          <div className="flex items-center justify-between">
            <span className="text-[9px] uppercase tracking-[0.25em] text-white/40">
              Créé par Opale Acquisition
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Fermer le menu"
              className="text-white/70 transition-colors hover:text-white"
            >
              <X size={22} strokeWidth={1.5} />
            </button>
          </div>

          <nav className="flex flex-1 flex-col items-start justify-center gap-7">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className="font-serif text-[40px] leading-none text-white transition-colors hover:text-[#FBFF8D]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <span className="text-[10px] uppercase tracking-[0.3em] text-white/30">
            {BRAND}
          </span>
        </div>
      )}

      {/* ============================================================ */}
      {/*  4. Slide-in product sheet                                    */}
      {/* ============================================================ */}
      <aside
        className={`fixed top-0 left-0 h-full w-full sm:w-[600px] lg:w-[648px] bg-[#FAF9F5] text-[#121212] z-30 overflow-y-auto transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isPanelOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{ boxShadow: '12px 0 45px rgba(0,0,0,0.22)' }}
        aria-hidden={!isPanelOpen}
      >
        <div className="flex flex-col min-h-full px-8 sm:px-12 lg:px-16 py-8">
          {/* Back button */}
          <button
            type="button"
            onClick={() => scrollToFraction(isSecondCard ? 0.82 : 0.35)}
            className="flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#121212] hover:text-[#8E8B84] transition-colors duration-300 self-start"
          >
            <ArrowLeft size={15} strokeWidth={1.5} />
            Retour à la série
          </button>

          {/* Product header (centered) */}
          <div className="flex-1 flex flex-col items-center justify-center text-center py-10">
            <span className="text-[11px] uppercase tracking-[0.15em] text-[#8E8B84]">
              {product.category}
            </span>
            <h2 className="mt-3 font-serif text-[34px] sm:text-[40px] leading-tight max-w-[420px]">
              {product.title}
            </h2>
            <p className="mt-4 text-[12px] leading-relaxed text-[#73716C] max-w-[380px]">
              {product.description}
            </p>

            <img
              src={product.image}
              alt={product.title}
              className="mt-8 w-full max-w-[460px] rounded-sm object-cover"
            />
          </div>

          {/* Transaction footer (full-bleed via negative margins) */}
          <div className="-mx-8 sm:-mx-12 lg:-mx-16 mt-8 border-t border-[#E5E5E2] px-8 sm:px-12 lg:px-16 pt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-5">
            <button
              type="button"
              className="flex-1 h-[50px] bg-[#121212] text-white text-[11px] uppercase tracking-[0.15em] hover:bg-black transition-colors duration-300"
            >
              Ajouter au panier atelier
            </button>

            <div className="flex items-center justify-between gap-4 border border-[#E5E5E2] h-[50px] px-4 select-none">
              <button
                type="button"
                aria-label="Diminuer la quantité"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="text-[#8E8B84] hover:text-[#121212] transition-colors duration-200"
              >
                <Minus size={15} strokeWidth={1.5} />
              </button>
              <span className="w-6 text-center text-[14px] tabular-nums">{quantity}</span>
              <button
                type="button"
                aria-label="Augmenter la quantité"
                onClick={() => setQuantity((q) => q + 1)}
                className="text-[#8E8B84] hover:text-[#121212] transition-colors duration-200"
              >
                <Plus size={15} strokeWidth={1.5} />
              </button>
            </div>

            <span className="font-serif text-[34px] leading-none text-center sm:text-right whitespace-nowrap">
              {(product.price * quantity).toLocaleString('fr-FR')} €
            </span>
          </div>

          <p className="mt-4 text-center text-[11px] leading-relaxed text-[#8E8B84] sm:text-left">
            Livraison offerte · Retours sous 30 jours · Paiement sécurisé
          </p>
        </div>
      </aside>
    </div>
  )
}
