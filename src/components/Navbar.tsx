import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

const NAV_LINKS = [
  { href: '#servicos', label: 'Serviços' },
  { href: '#projetos', label: 'Projetos' },
  { href: '#habilidades', label: 'Stack' },
  { href: '#sobre', label: 'Sobre' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-ink/82 backdrop-blur-xl border-b border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.45)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto max-w-6xl px-6 h-20 flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="h-11 w-11 rounded-full bg-gradient-to-br from-white via-ice to-accent p-0.5 shadow-md overflow-hidden transition-transform duration-300 group-hover:scale-105">
            <img
              src="/images/logomarca.png"
              alt="Logo Cauã Vitório"
              className="h-full w-full rounded-full object-contain bg-ink"
            />
          </div>
          <div>
            <span className="block font-display text-lg font-bold tracking-tight text-ice leading-none">
              Cauã Vitório
            </span>
            <span className="block font-mono text-[10px] tracking-[0.22em] uppercase text-muted mt-1">
              Dev &amp; Designer
            </span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-8" aria-label="Navegação principal">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative font-sans text-sm font-medium text-muted hover:text-ice transition-colors py-1 after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:h-[2px] after:w-0 after:bg-accent after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contato"
            className="inline-flex items-center rounded-full bg-accent px-5 py-2.5 font-sans text-sm font-semibold text-ink hover:bg-accent-bright transition-all duration-200 shadow-[0_0_24px_rgba(255,122,0,0.3)] hover:shadow-[0_0_32px_rgba(255,122,0,0.5)]"
          >
            Contato
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={mobileOpen}
          className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-surface/80 text-ice"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-ink/95 backdrop-blur-xl px-6 py-6">
          <nav className="flex flex-col gap-3" aria-label="Navegação mobile">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-3 text-base font-medium text-ice/90 hover:bg-white/5 hover:text-accent transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contato"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-xl bg-accent px-5 py-3.5 text-base font-semibold text-ink"
            >
              Contato
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
