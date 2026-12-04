import { useEffect, useState } from 'react'
import { ShieldCheck, X } from 'lucide-react'
import { LEGAL_METADATA, type LegalDocType } from '../data/legal'

type ConsentChoice = 'accepted' | 'essential_only'

interface StoredConsent {
  choice: ConsentChoice
  version: string
  updatedAt: string
}

interface ConsentBannerProps {
  visible: boolean
  forceOpen: boolean
  onDismissForceOpen: () => void
  onOpenLegal: (doc: LegalDocType) => void
}

function readStoredConsent(): StoredConsent | null {
  try {
    const raw = window.localStorage.getItem(LEGAL_METADATA.storageKey)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<StoredConsent>
    if (
      (parsed.choice === 'accepted' || parsed.choice === 'essential_only') &&
      parsed.version === LEGAL_METADATA.version
    ) {
      return {
        choice: parsed.choice,
        version: parsed.version,
        updatedAt: parsed.updatedAt ?? '',
      }
    }
    return null
  } catch {
    return null
  }
}

export function ConsentBanner({
  visible,
  forceOpen,
  onDismissForceOpen,
  onOpenLegal,
}: ConsentBannerProps) {
  const [stored, setStored] = useState<StoredConsent | null>(() => readStoredConsent())

  useEffect(() => {
    setStored(readStoredConsent())
  }, [])

  const shouldRender = (visible && stored === null) || forceOpen
  if (!shouldRender) return null

  const saveChoice = (choice: ConsentChoice) => {
    const payload: StoredConsent = {
      choice,
      version: LEGAL_METADATA.version,
      updatedAt: new Date().toISOString(),
    }
    try {
      window.localStorage.setItem(LEGAL_METADATA.storageKey, JSON.stringify(payload))
    } catch {
      // Ignora erro caso armazenamento local esteja bloqueado em navegação privada
    }
    setStored(payload)
    if (forceOpen) {
      onDismissForceOpen()
    }
  }

  return (
    <aside
      aria-label="Aviso de privacidade e consentimento LGPD"
      className="fixed bottom-5 left-4 right-4 sm:right-auto sm:max-w-lg z-45 rounded-2xl border border-white/15 bg-ink/95 backdrop-blur-xl p-5 shadow-[0_24px_64px_rgba(0,0,0,0.7)]"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
          <ShieldCheck className="h-4 w-4 shrink-0" />
          <span>Privacidade &amp; LGPD</span>
        </div>

        {forceOpen && (
          <button
            type="button"
            onClick={onDismissForceOpen}
            aria-label="Fechar preferências de privacidade"
            className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 text-muted hover:text-ice cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <p className="text-xs sm:text-[13px] leading-relaxed text-muted">
        Este portfólio usa apenas armazenamento local essencial para salvar sua preferência de
        privacidade e só coleta dados pessoais no formulário de contato mediante seu consentimento
        expresso. Consulte nossa{' '}
        <button
          type="button"
          onClick={() => onOpenLegal('privacy')}
          className="text-accent underline underline-offset-2 hover:text-accent-bright cursor-pointer"
        >
          Política de Privacidade
        </button>{' '}
        e os{' '}
        <button
          type="button"
          onClick={() => onOpenLegal('terms')}
          className="text-accent underline underline-offset-2 hover:text-accent-bright cursor-pointer"
        >
          Termos de Uso
        </button>
        .
      </p>

      {stored && (
        <p className="mt-2.5 font-mono text-[11px] text-ice/80">
          Preferência atual:{' '}
          <span className="text-accent">
            {stored.choice === 'accepted' ? 'Aceito' : 'Apenas essenciais'}
          </span>
        </p>
      )}

      <div className="mt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
        <button
          type="button"
          onClick={() => saveChoice('essential_only')}
          className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-surface px-4 py-2.5 font-sans text-xs font-semibold text-ice/90 hover:border-white/30 transition-colors cursor-pointer"
        >
          Apenas essenciais
        </button>
        <button
          type="button"
          onClick={() => saveChoice('accepted')}
          className="inline-flex items-center justify-center rounded-xl bg-accent px-4 py-2.5 font-sans text-xs font-semibold text-ink hover:bg-accent-bright transition-colors cursor-pointer"
        >
          Aceitar e continuar
        </button>
      </div>
    </aside>
  )
}
