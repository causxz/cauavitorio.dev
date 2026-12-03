import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ArrowDown, ArrowUpRight, Sparkles, Zap } from 'lucide-react'
import { HeroParticles } from './HeroParticles'
import { useDeviceProfile } from '../hooks/useDeviceProfile'

interface HeroProps {
  revealCompleted: boolean
}

export function Hero({ revealCompleted }: HeroProps) {
  const { isMobile, prefersReducedMotion } = useDeviceProfile()
  const [manualLightMode, setManualLightMode] = useState(false)
  const [particleCount, setParticleCount] = useState(100_000)
  const contentRef = useRef<HTMLDivElement | null>(null)

  const effectiveLightMode = isMobile || manualLightMode

  useEffect(() => {
    if (!revealCompleted || prefersReducedMotion || !contentRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-stagger',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.09,
          ease: 'power3.out',
        }
      )
    }, contentRef)

    return () => ctx.revert()
  }, [revealCompleted, prefersReducedMotion])

  const formattedCount = particleCount >= 1000 ? `${Math.round(particleCount / 1000)}K` : `${particleCount}`

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-ink pt-24 pb-16 editorial-grid-bg"
    >
      {/* Brilhos atmosféricos sutis da marca */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-32 h-[480px] w-[480px] rounded-full bg-ocean/25 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-accent/12 blur-[140px]"
      />

      {/* Efeito 4: Escultura 3D de partículas interativas */}
      <HeroParticles lightMode={effectiveLightMode} onCountChange={setParticleCount} />

      {/* Vinheta suave à esquerda para contraste editorial impecável do texto */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_24%_52%,rgba(5,12,24,0.88)_0%,rgba(5,12,24,0.52)_46%,rgba(5,12,24,0.12)_100%)]"
      />

      <div ref={contentRef} className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-6">
        <div className="max-w-3xl">
          <div className="hero-stagger inline-flex max-w-full items-center gap-2.5 rounded-full border border-white/15 bg-surface/75 backdrop-blur-md px-3.5 sm:px-4 py-2 mb-6 sm:mb-8">
            <span className="h-2 w-2 shrink-0 rounded-full bg-accent animate-pulse" />
            <span className="font-mono text-[10px] sm:text-[11px] leading-snug tracking-[0.14em] sm:tracking-[0.2em] uppercase text-ice/90">
              Disponível para novos projetos — Camaçari, BA
            </span>
          </div>

          <h1 className="hero-stagger font-display text-[clamp(1.7rem,7.2vw,4.25rem)] font-extrabold tracking-[-0.03em] leading-[1.1] sm:leading-[1.04] break-words text-ice">
            Transformando <span className="text-accent">Ideias</span> em Experiências Digitais{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-amber-300 to-sky-300">
              Impactantes
            </span>
          </h1>

          <p className="hero-stagger mt-5 sm:mt-7 max-w-2xl text-base sm:text-lg md:text-xl leading-relaxed text-muted">
            Desenvolvimento de sites, landing pages e design gráfico que capturam a essência da sua
            marca e convertem visitantes em clientes.
          </p>

          <div className="hero-stagger mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <a
              href="#projetos"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-accent px-8 py-4 font-sans text-base font-semibold text-ink hover:bg-accent-bright transition-all duration-300 shadow-[0_12px_36px_rgba(255,122,0,0.34)] hover:-translate-y-0.5"
            >
              <span>Veja meus projetos</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href="#contato"
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/20 bg-surface/60 backdrop-blur-md px-8 py-4 font-sans text-base font-semibold text-ice hover:border-accent/60 hover:bg-white/10 transition-all duration-300 hover:-translate-y-0.5"
            >
              <span>Entre em contato</span>
            </a>
          </div>

          <div className="hero-stagger mt-12 flex flex-wrap items-center gap-4 pt-6 border-t border-white/10">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-muted">
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              <span>
                {isMobile
                  ? `Toque sobre o 3D • ${formattedCount} partículas (modo leve mobile)`
                  : `Passe o cursor sobre o 3D para dispersar • ${formattedCount} partículas WebGL`}
              </span>
            </div>

            {!isMobile && (
              <button
                type="button"
                onClick={() => setManualLightMode((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] text-ice/80 hover:border-accent/60 hover:text-accent transition-colors cursor-pointer"
              >
                <Zap className="h-3 w-3 text-accent" />
                {manualLightMode ? 'Ativar 100K partículas' : 'Modo leve (18K)'}
              </button>
            )}
          </div>
        </div>
      </div>

      <a
        href="#servicos"
        aria-label="Rolar para serviços"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-surface/70 backdrop-blur-md text-ice/80 hover:border-accent hover:text-accent transition-colors animate-bounce"
      >
        <ArrowDown className="h-4 w-4" />
      </a>
    </section>
  )
}
