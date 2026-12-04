import { useState, type FormEvent } from 'react'
import { Loader2, Mail, MapPin, MessageCircle, Send, ShieldCheck } from 'lucide-react'
import { CONTACT } from '../data/portfolio'
import { LEGAL_METADATA, type LegalDocType } from '../data/legal'

function SocialIcon({ name }: { name: string }) {
  if (name === 'LinkedIn') {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
      </svg>
    )
  }
  if (name === 'Instagram') {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
        <path d="M7.75 2H16.25C19.42 2 22 4.58 22 7.75V16.25C22 19.42 19.42 22 16.25 22H7.75C4.58 22 2 19.42 2 16.25V7.75C2 4.58 4.58 2 7.75 2ZM16.25 4H7.75C5.68 4 4 5.68 4 7.75V16.25C4 18.32 5.68 20 7.75 20H16.25C18.32 20 20 18.32 20 16.25V7.75C20 5.68 18.32 4 16.25 4ZM12 7.25C14.62 7.25 16.75 9.38 16.75 12C16.75 14.62 14.62 16.75 12 16.75C9.38 16.75 7.25 14.62 7.25 12C7.25 9.38 9.38 7.25 12 7.25ZM12 9.25C10.48 9.25 9.25 10.48 9.25 12C9.25 13.52 10.48 14.75 12 14.75C13.52 14.75 14.75 13.52 14.75 12C14.75 10.48 13.52 9.25 12 9.25ZM17.25 5.5C17.94 5.5 18.5 6.06 18.5 6.75C18.5 7.44 17.94 8 17.25 8C16.56 8 16 7.44 16 6.75C16 6.06 16.56 5.5 17.25 5.5Z" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
      <path d="M12 2C6.475 2 2 6.475 2 12C2 16.425 4.8625 20.1625 8.8375 21.4875C9.3375 21.575 9.525 21.275 9.525 21.0125C9.525 20.775 9.5125 19.9875 9.5125 19.15C7 19.6125 6.35 18.5375 6.15 17.975C6.0375 17.6875 5.55 16.8 5.125 16.5625C4.775 16.375 4.275 15.9125 5.1125 15.9C5.9 15.8875 6.4625 16.625 6.65 16.925C7.55 18.4375 8.9875 18.0125 9.5625 17.75C9.65 17.1 9.9125 16.6625 10.2 16.4125C7.975 16.1625 5.65 15.3 5.65 11.475C5.65 10.3875 6.0375 9.4875 6.675 8.7875C6.575 8.5375 6.225 7.5125 6.775 6.1375C6.775 6.1375 7.6125 5.875 9.525 7.1625C10.325 6.9375 11.175 6.825 12.025 6.825C12.875 6.825 13.725 6.9375 14.525 7.1625C16.4375 5.8625 17.275 6.1375 17.275 6.1375C17.825 7.5125 17.475 8.5375 17.375 8.7875C18.0125 9.4875 18.4 10.375 18.4 11.475C18.4 15.3125 16.0625 16.1625 13.8375 16.4125C14.2 16.725 14.5125 17.325 14.5125 18.2625C14.5125 19.6 14.5 20.675 14.5 21.0125C14.5 21.275 14.6875 21.5875 15.1875 21.4875C19.1375 20.1625 22 16.4125 22 12C22 6.475 17.525 2 12 2Z" />
    </svg>
  )
}

interface ContactProps {
  onOpenLegal: (doc: LegalDocType) => void
}

export function Contact({ onOpenLegal }: ContactProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [consentAccepted, setConsentAccepted] = useState(false)
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [feedback, setFeedback] = useState('')

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!consentAccepted) {
      setStatus('error')
      setFeedback('Para enviar sua mensagem, confirme o consentimento de tratamento de dados (LGPD).')
      return
    }

    setStatus('sending')
    setFeedback('')

    const formData = new FormData()
    formData.append('name', name)
    formData.append('email', email)
    formData.append('message', message)
    formData.append('lgpd_consent', 'Aceito pelo titular no formulário')
    formData.append('lgpd_consent_timestamp', new Date().toISOString())
    formData.append('lgpd_policy_version', LEGAL_METADATA.version)

    try {
      const response = await fetch(CONTACT.formspreeUrl, {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      })

      if (response.ok) {
        setStatus('success')
        setFeedback('Mensagem enviada com sucesso! Entrarei em contato em breve.')
        setName('')
        setEmail('')
        setMessage('')
        setConsentAccepted(false)
      } else {
        const data = (await response.json().catch(() => null)) as {
          errors?: Array<{ message: string }>
        } | null
        setStatus('error')
        setFeedback(
          data?.errors?.map((err) => err.message).join(', ') ||
            'Ops! Houve um problema ao enviar seu formulário.'
        )
      }
    } catch {
      setStatus('error')
      setFeedback('Erro de conexão. Verifique sua internet e tente novamente.')
    }
  }

  return (
    <section id="contato" className="relative py-24 md:py-32 bg-surface/55 border-t border-white/10">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl mb-14">
          <p className="font-mono text-xs tracking-[0.26em] uppercase text-accent mb-3">
            05 / Contato
          </p>
          <h2 className="font-display text-[clamp(1.65rem,6.5vw,3rem)] leading-[1.12] font-bold tracking-tight text-ice">
            Vamos criar algo incrível juntos?
          </h2>
          <p className="mt-4 text-muted text-base md:text-lg">
            Entre em contato para discutirmos seu projeto ou trocar ideias sobre tecnologia e design.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-white/10 bg-ink/85 p-8">
            <div>
              <h3 className="font-display text-2xl font-bold text-ice mb-8">
                Informações de Contato
              </h3>

              <div className="space-y-6">
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="flex items-start gap-4 group"
                >
                  <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-surface text-sky-300 group-hover:border-accent/50 group-hover:text-accent transition-colors">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block font-mono text-xs uppercase tracking-wider text-muted">
                      Email
                    </span>
                    <span className="text-ice font-medium group-hover:text-accent transition-colors break-all">
                      {CONTACT.email}
                    </span>
                  </div>
                </a>

                <a
                  href={CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 group"
                >
                  <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-surface text-emerald-400 group-hover:border-accent/50 group-hover:text-accent transition-colors">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block font-mono text-xs uppercase tracking-wider text-muted">
                      WhatsApp
                    </span>
                    <span className="text-ice font-medium group-hover:text-accent transition-colors">
                      {CONTACT.whatsappDisplay}
                    </span>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-surface text-accent">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block font-mono text-xs uppercase tracking-wider text-muted">
                      Localização
                    </span>
                    <span className="text-ice font-medium">{CONTACT.location}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-white/10">
              <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-muted mb-4">
                Conecte-se comigo
              </h4>
              <div className="flex items-center gap-3">
                {CONTACT.socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/12 bg-surface text-ice/80 hover:border-accent hover:bg-accent hover:text-ink transition-all duration-200"
                  >
                    <SocialIcon name={social.name} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-ink/85 p-8 md:p-10">
            <h3 className="font-display text-2xl font-bold text-ice mb-6">
              Envie uma mensagem
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="contact-name" className="block font-mono text-xs uppercase tracking-wider text-muted mb-2">
                  Seu nome
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Digite seu nome"
                  required
                  className="w-full rounded-xl border border-white/15 bg-surface px-4 py-3.5 text-ice placeholder:text-muted/55 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30 transition-all"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block font-mono text-xs uppercase tracking-wider text-muted mb-2">
                  Seu email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Digite seu email"
                  required
                  className="w-full rounded-xl border border-white/15 bg-surface px-4 py-3.5 text-ice placeholder:text-muted/55 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30 transition-all"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block font-mono text-xs uppercase tracking-wider text-muted mb-2">
                  Sua mensagem
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Descreva seu projeto ou dúvida..."
                  required
                  className="w-full rounded-xl border border-white/15 bg-surface px-4 py-3.5 text-ice placeholder:text-muted/55 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30 transition-all resize-y"
                />
              </div>

              <div className="rounded-xl border border-white/12 bg-surface/70 p-4">
                <label
                  htmlFor="contact-lgpd-consent"
                  className="flex items-start gap-3 cursor-pointer"
                >
                  <input
                    id="contact-lgpd-consent"
                    type="checkbox"
                    checked={consentAccepted}
                    onChange={(e) => setConsentAccepted(e.target.checked)}
                    required
                    className="mt-1 h-4 w-4 shrink-0 rounded border-white/30 bg-ink accent-accent cursor-pointer"
                  />
                  <span className="text-xs sm:text-[13px] leading-relaxed text-muted">
                    Concordo com a{' '}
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
                    , autorizando o tratamento dos meus dados pessoais (nome, e-mail e mensagem)
                    exclusivamente para retorno deste contato, conforme a LGPD.
                  </span>
                </label>
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-accent px-6 py-4 font-sans text-base font-semibold text-ink hover:bg-accent-bright disabled:opacity-60 transition-all duration-200 cursor-pointer"
              >
                {status === 'sending' ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span>Enviando...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Enviar mensagem</span>
                  </>
                )}
              </button>

              <p className="flex items-center gap-2 text-xs text-muted/85">
                <ShieldCheck className="h-4 w-4 shrink-0 text-accent" />
                <span>
                  Seus dados são usados apenas para responder à sua solicitação e você pode
                  solicitar a exclusão a qualquer momento.
                </span>
              </p>

              {status !== 'idle' && status !== 'sending' && feedback && (
                <div
                  role="status"
                  className={`rounded-xl border p-4 text-center text-sm font-medium ${
                    status === 'success'
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                      : 'border-red-500/40 bg-red-500/10 text-red-300'
                  }`}
                >
                  {feedback}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
