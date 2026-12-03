import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ArrowUpRight } from 'lucide-react'
import { PROJECTS } from '../data/portfolio'
import { useDeviceProfile } from '../hooks/useDeviceProfile'

export function Projects() {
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
            '.project-item',
            { y: 32, opacity: 0.15 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              stagger: 0.14,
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
    <section ref={sectionRef} id="projetos" className="relative py-24 md:py-32 bg-ink">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="font-mono text-xs tracking-[0.26em] uppercase text-accent mb-3">
              02 / Projetos Recentes
            </p>
            <h2 className="font-display text-[clamp(1.65rem,6.5vw,3rem)] leading-[1.12] font-bold tracking-tight text-ice">
              Trabalhos selecionados
            </h2>
          </div>
          <p className="max-w-md text-muted text-base md:text-lg">
            Confira alguns dos trabalhos que desenvolvi para clientes e projetos acadêmicos full stack.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className={`project-item group relative overflow-hidden rounded-2xl border border-white/12 bg-surface/80 transition-[border-color,box-shadow,background-color] duration-300 hover:border-accent/50 hover:shadow-[0_28px_70px_rgba(0,0,0,0.55)] ${
                project.featured ? 'lg:col-span-2 grid grid-cols-1 lg:grid-cols-12' : 'flex flex-col'
              }`}
            >
              <div
                className={`relative overflow-hidden bg-navy/40 ${
                  project.featured ? 'lg:col-span-7 h-72 lg:h-[400px]' : 'h-64'
                }`}
              >
                <img
                  src={project.image}
                  alt={project.alt}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-transparent" />
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="rounded-full bg-ink/85 backdrop-blur-md border border-white/15 px-3 py-1 font-mono text-xs text-ice">
                    {project.index}
                  </span>
                  <span className="rounded-full bg-accent px-3 py-1 font-mono text-xs font-semibold text-ink">
                    {project.badge}
                  </span>
                </div>
              </div>

              <div
                className={`p-8 flex flex-col justify-between ${
                  project.featured ? 'lg:col-span-5 lg:p-10' : 'flex-1'
                }`}
              >
                <div>
                  <h3 className="font-display text-2xl md:text-[1.7rem] font-bold text-ice leading-snug mb-4">
                    {project.title}
                  </h3>
                  <p className="text-muted leading-relaxed text-[15px] mb-6">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-ocean/40 bg-ocean/15 px-3 py-1 font-mono text-xs text-sky-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 rounded-full bg-ice px-6 py-3 font-sans text-sm font-semibold text-ink hover:bg-accent transition-colors duration-200"
                  >
                    <span>Ver Projeto Online</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
