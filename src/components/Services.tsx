import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { Code2, Palette, Rocket } from 'lucide-react'
import { SERVICES, type ServiceItem } from '../data/portfolio'
import { useDeviceProfile } from '../hooks/useDeviceProfile'

function renderServiceIcon(icon: ServiceItem['icon']) {
  switch (icon) {
    case 'code':
      return <Code2 className="h-6 w-6 text-sky-300" />
    case 'rocket':
      return <Rocket className="h-6 w-6 text-accent" />
    case 'palette':
      return <Palette className="h-6 w-6 text-amber-300" />
  }
}

export function Services() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const { prefersReducedMotion } = useDeviceProfile()

  useEffect(() => {
    const section = sectionRef.current
    if (!section || prefersReducedMotion) return

    let hasAnimated = false
    const ctx = gsap.context(() => {}, section)

    const observer = new IntersectionObserver(
      (entries) => {
        if (hasAnimated || !entries[0]?.isIntersecting) return
        hasAnimated = true
        observer.disconnect()

        ctx.add(() => {
          gsap.fromTo(
            '.service-card',
            { y: 28, opacity: 0.15 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              stagger: 0.12,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            }
          )
        })
      },
      { threshold: 0.05, rootMargin: '0px 0px 80px 0px' }
    )

    observer.observe(section)

    return () => {
      observer.disconnect()
      ctx.revert()
    }
  }, [prefersReducedMotion])

  return (
    <section ref={sectionRef} id="servicos" className="relative py-24 md:py-32 bg-surface/40 border-t border-white/10">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="font-mono text-xs tracking-[0.26em] uppercase text-accent mb-3">
              01 / O que eu faço
            </p>
            <h2 className="font-display text-[clamp(1.65rem,6.5vw,3rem)] leading-[1.12] font-bold tracking-tight text-ice">
              Soluções digitais completas
            </h2>
          </div>
          <p className="max-w-md text-muted text-base md:text-lg">
            Ofereço soluções completas em desenvolvimento web e design para alavancar sua presença digital.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICES.map((service) => (
            <article
              key={service.index}
              className="service-card group relative flex flex-col justify-between rounded-2xl border border-white/10 bg-ink/80 p-8 transition-[border-color,box-shadow,background-color] duration-300 hover:-translate-y-1.5 hover:border-accent/50 hover:shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <div className="inline-flex h-13 w-13 items-center justify-center rounded-xl border border-white/10 bg-surface group-hover:border-accent/40 transition-colors">
                    {renderServiceIcon(service.icon)}
                  </div>
                  <span className="font-mono text-sm font-semibold text-muted/70 group-hover:text-accent transition-colors">
                    /{service.index}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold text-ice mb-4">
                  {service.title}
                </h3>
                <p className="text-muted leading-relaxed text-[15px]">
                  {service.description}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-ice/85"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
