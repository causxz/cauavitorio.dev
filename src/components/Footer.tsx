import { CONTACT } from '../data/portfolio'
import type { LegalDocType } from '../data/legal'

interface FooterProps {
  onOpenLegal: (doc: LegalDocType) => void
  onOpenConsent: () => void
}

export function Footer({ onOpenLegal, onOpenConsent }: FooterProps) {
  return (
    <footer className="relative bg-ink border-t border-white/10 py-14">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <div className="flex items-center gap-3.5">
            <div className="h-12 w-12 rounded-full bg-gradient-to-br from-white via-ice to-accent p-0.5 overflow-hidden">
              <img
                src="/images/logomarca.png"
                alt="Logo Cauã Vitório"
                className="h-full w-full rounded-full object-contain bg-ink"
              />
            </div>
            <div>
              <p className="font-display text-lg font-bold text-ice">Cauã Vitório</p>
              <p className="text-sm text-muted">
                Vamos criar algo incrível juntos?{' '}
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="text-accent hover:underline font-medium"
                >
                  {CONTACT.email}
                </a>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 font-mono text-xs text-muted">
            <a href="#servicos" className="hover:text-ice transition-colors">
              Serviços
            </a>
            <a href="#projetos" className="hover:text-ice transition-colors">
              Projetos
            </a>
            <a href="#habilidades" className="hover:text-ice transition-colors">
              Stack
            </a>
            <a href="#sobre" className="hover:text-ice transition-colors">
              Sobre
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-muted">
          <div className="flex flex-wrap items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-accent transition-colors cursor-pointer"
            >
              Política de Privacidade
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-accent transition-colors cursor-pointer"
            >
              Termos de Uso
            </button>
            <button
              type="button"
              onClick={onOpenConsent}
              className="hover:text-accent transition-colors cursor-pointer"
            >
              Preferências de Privacidade (LGPD)
            </button>
          </div>

          <span>&copy; 2026 Cauã Vitório. Todos os direitos reservados.</span>
        </div>
      </div>
    </footer>
  )
}

export function WhatsAppFloatingButton() {
  return (
    <a
      href={CONTACT.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed bottom-6 right-6 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-[0_12px_32px_rgba(16,185,129,0.45)] hover:bg-emerald-400 hover:scale-105 transition-all duration-300 animate-float-slow"
    >
      <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current" aria-hidden="true">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.99 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67ZM8.53 7.33C8.37 7.33 8.1 7.39 7.87 7.64C7.65 7.89 7 8.5 7 9.71C7 10.93 7.89 12.11 8 12.27C8.14 12.44 9.76 14.94 12.25 16.01C14.32 16.9 14.74 16.72 15.19 16.68C15.65 16.64 16.66 16.08 16.87 15.5C17.08 14.92 17.08 14.42 17.02 14.32C16.96 14.21 16.79 14.15 16.54 14.03C16.29 13.91 15.07 13.31 14.84 13.22C14.62 13.14 14.45 13.1 14.29 13.35C14.12 13.6 13.65 14.15 13.5 14.32C13.36 14.49 13.21 14.51 12.96 14.38C12.71 14.26 11.91 13.99 10.95 13.14C10.21 12.48 9.71 11.66 9.57 11.41C9.42 11.16 9.55 11.03 9.68 10.91C9.79 10.8 9.93 10.62 10.05 10.48C10.17 10.33 10.21 10.23 10.3 10.06C10.38 9.9 10.34 9.75 10.28 9.63C10.21 9.5 9.72 8.29 9.51 7.79C9.31 7.31 9.1 7.37 8.95 7.36C8.81 7.35 8.66 7.33 8.53 7.33Z" />
      </svg>
    </a>
  )
}
