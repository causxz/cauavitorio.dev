import { useEffect } from 'react'
import { FileText, Mail, ShieldCheck, X } from 'lucide-react'
import {
  LEGAL_METADATA,
  PRIVACY_SECTIONS,
  TERMS_SECTIONS,
  type LegalDocType,
} from '../data/legal'

interface LegalModalProps {
  doc: LegalDocType | null
  onClose: () => void
  onSwitchDoc: (doc: LegalDocType) => void
}

export function LegalModal({ doc, onClose, onSwitchDoc }: LegalModalProps) {
  useEffect(() => {
    if (!doc) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [doc, onClose])

  if (!doc) return null

  const isPrivacy = doc === 'privacy'
  const sections = isPrivacy ? PRIVACY_SECTIONS : TERMS_SECTIONS
  const title = isPrivacy ? 'Política de Privacidade' : 'Termos de Uso'

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-ink/80 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl rounded-2xl border border-white/15 bg-surface shadow-[0_32px_90px_rgba(0,0,0,0.7)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="border-b border-white/10 bg-ink/90 px-6 py-5 sm:px-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-[10px] tracking-[0.2em] uppercase text-accent mb-3">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>LGPD • Lei nº 13.709/2018</span>
              </div>
              <h2
                id="legal-modal-title"
                className="font-display text-2xl sm:text-3xl font-bold text-ice"
              >
                {title}
              </h2>
              <p className="mt-1 font-mono text-xs text-muted">
                Versão {LEGAL_METADATA.version} • Atualizada em {LEGAL_METADATA.lastUpdated}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar documento legal"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-surface text-ice/80 hover:border-accent hover:text-accent transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onSwitchDoc('privacy')}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-xs transition-colors cursor-pointer ${
                isPrivacy
                  ? 'bg-accent text-ink font-semibold'
                  : 'border border-white/15 bg-surface text-muted hover:text-ice'
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Política de Privacidade</span>
            </button>
            <button
              type="button"
              onClick={() => onSwitchDoc('terms')}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-xs transition-colors cursor-pointer ${
                !isPrivacy
                  ? 'bg-accent text-ink font-semibold'
                  : 'border border-white/15 bg-surface text-muted hover:text-ice'
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Termos de Uso</span>
            </button>
          </div>
        </div>

        <div className="max-h-[62vh] overflow-y-auto px-6 py-6 sm:px-8 space-y-7">
          {sections.map((section) => (
            <section key={section.title} className="space-y-3">
              <h3 className="font-display text-lg font-bold text-ice">{section.title}</h3>
              {section.paragraphs.map((paragraph, idx) => (
                <p key={idx} className="text-sm leading-relaxed text-muted">
                  {paragraph}
                </p>
              ))}
              {section.bullets && (
                <ul className="space-y-2 pl-4 border-l border-accent/40">
                  {section.bullets.map((item) => (
                    <li key={item} className="text-sm leading-relaxed text-ice/85">
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <div className="border-t border-white/10 bg-ink/90 px-6 py-4 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <a
            href={`mailto:${LEGAL_METADATA.email}`}
            className="inline-flex items-center gap-2 font-mono text-xs text-muted hover:text-accent transition-colors"
          >
            <Mail className="h-3.5 w-3.5 text-accent" />
            <span>Encarregado / Contato LGPD: {LEGAL_METADATA.email}</span>
          </a>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-2.5 font-sans text-sm font-semibold text-ink hover:bg-accent-bright transition-colors cursor-pointer w-full sm:w-auto"
          >
            Entendi e fechar
          </button>
        </div>
      </div>
    </div>
  )
}
