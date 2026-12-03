import { ArrowUpRight, Code2 } from 'lucide-react'
import { COMPETENCIES } from '../data/portfolio'

export function About() {
  return (
    <section id="sobre" className="relative py-24 md:py-32 bg-ink">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-72 sm:w-80 md:w-96">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-3xl border border-accent/35 rotate-3 pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-3xl border border-ocean/40 -rotate-2 pointer-events-none"
              />
              <div className="relative aspect-square overflow-hidden rounded-3xl border border-white/15 bg-surface shadow-[0_28px_70px_rgba(0,0,0,0.55)]">
                <img
                  src="/images/sobreMim.png"
                  alt="Cauã Vitório"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="absolute -bottom-5 -right-4 inline-flex items-center gap-2.5 rounded-2xl border border-white/15 bg-ink/90 backdrop-blur-md px-4 py-3 shadow-xl">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-ink">
                  <Code2 className="h-5 w-5" />
                </div>
                <div>
                  <span className="block font-display text-sm font-bold text-ice leading-none">
                    Dev &amp; Design
                  </span>
                  <span className="block font-mono text-[10px] text-muted mt-1">
                    Full Stack &amp; UI
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-[0.26em] uppercase text-accent mb-3">
              04 / Sobre Mim
            </p>
            <h2 className="font-display text-[clamp(1.65rem,6.5vw,3rem)] leading-[1.12] font-bold tracking-tight text-ice mb-6">
              Código limpo encontra design memorável
            </h2>

            <div className="space-y-5 text-muted text-base md:text-lg leading-relaxed mb-10">
              <p>
                Olá! Sou <strong className="text-accent font-semibold">Cauã Vitório</strong>, um
                profissional apaixonado por criar soluções digitais que unem design e tecnologia.
                Com experiência em desenvolvimento web, mobile e design gráfico, meu objetivo é
                ajudar empresas e empreendedores a construírem uma presença online forte e
                memorável.
              </p>
              <p>
                Estou sempre em busca de novos desafios e aprendizados para entregar o melhor
                resultado possível. Acredito que a combinação de código limpo, design intuitivo e
                performance é a chave para experiências digitais excepcionais.
              </p>
            </div>

            <div className="mb-10">
              <h3 className="font-mono text-xs tracking-[0.22em] uppercase text-ice/80 mb-4">
                Especialidades
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {COMPETENCIES.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-white/10 bg-surface/65 p-5 flex flex-col justify-between"
                  >
                    <div>
                      <h4 className="font-display text-base font-bold text-ice mb-2">
                        {pillar.title}
                      </h4>
                      <p className="text-xs leading-relaxed text-muted mb-4">
                        {pillar.summary}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {pillar.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/10 bg-ink/80 px-2.5 py-0.5 font-mono text-[11px] text-ice/90"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <a
              href="#contato"
              className="inline-flex items-center gap-2.5 rounded-full bg-accent px-8 py-4 font-sans text-base font-semibold text-ink hover:bg-accent-bright transition-all duration-300 shadow-[0_12px_32px_rgba(255,122,0,0.3)] hover:-translate-y-0.5"
            >
              <span>Vamos trabalhar juntos?</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
