import { useEffect, useRef, useState, type ReactNode } from 'react'
import gsap from 'gsap'
import { useDeviceProfile } from '../hooks/useDeviceProfile'

interface ClipPathRevealProps {
  children: ReactNode
  onRevealComplete?: () => void
}

export function ClipPathReveal({ children, onRevealComplete }: ClipPathRevealProps) {
  const { prefersReducedMotion } = useDeviceProfile()
  const contentRef = useRef<HTMLDivElement | null>(null)
  const overlayRef = useRef<HTMLDivElement | null>(null)
  const lineRef = useRef<HTMLDivElement | null>(null)
  const labelRef = useRef<HTMLDivElement | null>(null)
  const [revealed, setRevealed] = useState(prefersReducedMotion)

  useEffect(() => {
    const content = contentRef.current
    const overlay = overlayRef.current
    const line = lineRef.current
    const label = labelRef.current

    if (!content) return

    if (prefersReducedMotion) {
      gsap.set(content, { clearProps: 'clipPath,transform' })
      setRevealed(true)
      onRevealComplete?.()
      return
    }

    const ctx = gsap.context(() => {
      gsap.set(content, {
        clipPath: 'inset(49.7% 0% 49.7% 0%)',
      })

      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set(content, { clearProps: 'clipPath,transform' })
          setRevealed(true)
          onRevealComplete?.()
        },
      })

      if (line && label && overlay) {
        tl.fromTo(
          line,
          { scaleX: 0.12, opacity: 0.5 },
          { scaleX: 1, opacity: 1, duration: 0.42, ease: 'power3.out' }
        )
          .fromTo(
            label,
            { opacity: 0, y: 6 },
            { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' },
            '-=0.2'
          )
          .to(
            content,
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 1.18,
              ease: 'expo.inOut',
            },
            '+=0.06'
          )
          .to(
            [line, label],
            {
              opacity: 0,
              duration: 0.35,
              ease: 'power2.out',
            },
            '-=0.85'
          )
          .to(
            overlay,
            {
              opacity: 0,
              duration: 0.25,
              ease: 'power1.out',
            },
            '-=0.3'
          )
      } else {
        tl.to(content, {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.15,
          ease: 'expo.inOut',
        })
      }
    })

    return () => {
      ctx.revert()
      gsap.set(content, { clearProps: 'clipPath,transform' })
    }
  }, [prefersReducedMotion, onRevealComplete])

  return (
    <div className="relative min-h-screen bg-ink">
      {!revealed && (
        <div
          ref={overlayRef}
          aria-hidden="true"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-ink pointer-events-none"
        >
          <div
            ref={labelRef}
            className="mb-4 font-mono text-[11px] tracking-[0.32em] uppercase text-muted/90"
          >
            Cauã Vitório <span className="text-accent">//</span> Portfólio
          </div>
          <div
            ref={lineRef}
            className="h-[2px] w-full bg-gradient-to-r from-transparent via-accent to-transparent shadow-[0_0_24px_rgba(255,122,0,0.85)]"
          />
        </div>
      )}

      <div ref={contentRef} className="will-change-[clip-path]">
        {children}
      </div>
    </div>
  )
}
