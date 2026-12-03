import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Matter from 'matter-js'
import { MousePointerClick, Palette, RotateCcw } from 'lucide-react'
import { PHYSICS_PALETTES, PHYSICS_SKILLS, type PhysicsSkillItem } from '../data/portfolio'
import { useDeviceProfile } from '../hooks/useDeviceProfile'

interface SkillBodyMeta {
  item: PhysicsSkillItem
  width: number
  height: number
  radius: number
  styleIndex: number
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
) {
  ctx.beginPath()
  ctx.moveTo(x + radius, y)
  ctx.lineTo(x + width - radius, y)
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius)
  ctx.lineTo(x + width, y + height - radius)
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height)
  ctx.lineTo(x + radius, y + height)
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius)
  ctx.lineTo(x, y + radius)
  ctx.quadraticCurveTo(x, y, x + radius, y)
  ctx.closePath()
}

export function PhysicsSkills() {
  const { isMobile } = useDeviceProfile()
  const wrapperRef = useRef<HTMLDivElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  const [paletteIndex, setPaletteIndex] = useState(0)
  const [resetSeed, setResetSeed] = useState(0)

  const paletteIndexRef = useRef(paletteIndex)
  paletteIndexRef.current = paletteIndex

  const activeItems = useMemo(
    () => (isMobile ? PHYSICS_SKILLS.filter((item) => item.core) : PHYSICS_SKILLS),
    [isMobile]
  )

  const bodiesRef = useRef<Matter.Body[]>([])
  const metaMapRef = useRef<Map<number, SkillBodyMeta>>(new Map())

  const triggerPaletteCycle = useCallback(() => {
    setPaletteIndex((prev) => (prev + 1) % PHYSICS_PALETTES.length)

    // Impulso tátil nos objetos a cada clique
    for (const body of bodiesRef.current) {
      Matter.Body.applyForce(body, body.position, {
        x: (Math.random() - 0.5) * 0.045 * body.mass,
        y: -(0.045 + Math.random() * 0.04) * body.mass,
      })
      Matter.Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.14)
    }
  }, [])

  useEffect(() => {
    const wrapper = wrapperRef.current
    const canvas = canvasRef.current
    if (!wrapper || !canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const arenaHeight = isMobile ? 420 : 500
    let arenaWidth = wrapper.clientWidth || 800
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const syncCanvasSize = () => {
      arenaWidth = wrapper.clientWidth || 800
      canvas.width = Math.floor(arenaWidth * dpr)
      canvas.height = Math.floor(arenaHeight * dpr)
      canvas.style.width = `${arenaWidth}px`
      canvas.style.height = `${arenaHeight}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    syncCanvasSize()

    const engine = Matter.Engine.create({
      gravity: { x: 0, y: 0.95, scale: 0.001 },
    })

    const wallThickness = 80
    const createBoundaries = (w: number, h: number) => [
      Matter.Bodies.rectangle(w / 2, h + wallThickness / 2, w + wallThickness * 2, wallThickness, {
        isStatic: true,
        restitution: 0.5,
      }),
      Matter.Bodies.rectangle(w / 2, -wallThickness / 2, w + wallThickness * 2, wallThickness, {
        isStatic: true,
        restitution: 0.4,
      }),
      Matter.Bodies.rectangle(-wallThickness / 2, h / 2, wallThickness, h + wallThickness * 2, {
        isStatic: true,
        restitution: 0.6,
      }),
      Matter.Bodies.rectangle(w + wallThickness / 2, h / 2, wallThickness, h + wallThickness * 2, {
        isStatic: true,
        restitution: 0.6,
      }),
    ]

    let walls = createBoundaries(arenaWidth, arenaHeight)
    Matter.Composite.add(engine.world, walls)

    // Criar corpos físicos de cada skill
    ctx.font = isMobile ? '600 13px "Plus Jakarta Sans", sans-serif' : '600 14px "Plus Jakarta Sans", sans-serif'
    const metaMap = new Map<number, SkillBodyMeta>()
    const createdBodies: Matter.Body[] = []

    const cols = isMobile ? 3 : 5
    const stepY = isMobile ? 54 : 58

    activeItems.forEach((item, index) => {
      const textWidth = ctx.measureText(item.label).width
      const col = index % cols
      const row = Math.floor(index / cols)

      if (item.shape === 'disc') {
        const radius = Math.max(isMobile ? 28 : 34, textWidth / 2 + (isMobile ? 14 : 18))
        const rawX = ((col + 0.5) / cols) * arenaWidth + (Math.random() - 0.5) * 28
        const x = Math.max(radius + 12, Math.min(arenaWidth - radius - 12, rawX))
        const y = Math.min(arenaHeight - radius - 16, 48 + row * stepY + Math.random() * 14)
        const body = Matter.Bodies.circle(x, y, radius, {
          restitution: 0.62,
          friction: 0.14,
          frictionAir: 0.012,
          density: 0.0022,
        })
        metaMap.set(body.id, {
          item,
          width: radius * 2,
          height: radius * 2,
          radius,
          styleIndex: index % 4,
        })
        createdBodies.push(body)
      } else {
        const width = Math.max(isMobile ? 86 : 104, textWidth + (isMobile ? 34 : 44))
        const height = isMobile ? 40 : 46
        const halfW = width / 2
        const rawX = ((col + 0.5) / cols) * arenaWidth + (Math.random() - 0.5) * 28
        const x = Math.max(halfW + 12, Math.min(arenaWidth - halfW - 12, rawX))
        const y = Math.min(arenaHeight - height / 2 - 16, 48 + row * stepY + Math.random() * 14)
        const body = Matter.Bodies.rectangle(x, y, width, height, {
          chamfer: { radius: height / 2 },
          restitution: 0.56,
          friction: 0.16,
          frictionAir: 0.012,
          density: 0.002,
        })
        Matter.Body.setAngle(body, (Math.random() - 0.5) * 0.45)
        metaMap.set(body.id, {
          item,
          width,
          height,
          radius: height / 2,
          styleIndex: index % 4,
        })
        createdBodies.push(body)
      }
    })

    bodiesRef.current = createdBodies
    metaMapRef.current = metaMap
    Matter.Composite.add(engine.world, createdBodies)

    // Mouse / toque com preservação do scroll da página
    const mouse = Matter.Mouse.create(canvas)
    mouse.pixelRatio = dpr
    const mouseAny = mouse as unknown as { mousewheel?: EventListener }
    if (mouseAny.mousewheel) {
      mouse.element.removeEventListener('wheel', mouseAny.mousewheel)
      mouse.element.removeEventListener('mousewheel', mouseAny.mousewheel)
      mouse.element.removeEventListener('DOMMouseScroll', mouseAny.mousewheel)
    }

    const mouseConstraint = Matter.MouseConstraint.create(engine, {
      mouse,
      constraint: {
        stiffness: 0.18,
        damping: 0.12,
        render: { visible: false },
      },
    })
    Matter.Composite.add(engine.world, mouseConstraint)

    // Rastreio de velocidade do ponteiro para empurrar objetos proporcionalmente
    const pointer = {
      x: -999,
      y: -999,
      vx: 0,
      vy: 0,
      active: false,
      downX: 0,
      downY: 0,
    }

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      const nextX = e.clientX - rect.left
      const nextY = e.clientY - rect.top
      if (pointer.active) {
        pointer.vx = Math.max(-45, Math.min(45, nextX - pointer.x))
        pointer.vy = Math.max(-45, Math.min(45, nextY - pointer.y))
      }
      pointer.x = nextX
      pointer.y = nextY
      pointer.active = true
    }

    const handlePointerLeave = () => {
      pointer.active = false
      pointer.vx = 0
      pointer.vy = 0
    }

    const handlePointerDown = (e: PointerEvent) => {
      pointer.downX = e.clientX
      pointer.downY = e.clientY
    }

    const handlePointerUp = (e: PointerEvent) => {
      const moved = Math.hypot(e.clientX - pointer.downX, e.clientY - pointer.downY)
      if (moved < 8) {
        triggerPaletteCycle()
      }
    }

    canvas.addEventListener('pointermove', handlePointerMove)
    canvas.addEventListener('pointerleave', handlePointerLeave)
    canvas.addEventListener('pointerdown', handlePointerDown)
    canvas.addEventListener('pointerup', handlePointerUp)

    const onBeforeUpdate = () => {
      if (!pointer.active) return
      const speed = Math.hypot(pointer.vx, pointer.vy)
      if (speed < 0.8) return

      const radius = isMobile ? 95 : 130
      for (const body of createdBodies) {
        const dx = body.position.x - pointer.x
        const dy = body.position.y - pointer.y
        const dist = Math.hypot(dx, dy)
        if (dist < radius && dist > 1) {
          const falloff = 1 - dist / radius
          const forceScale = falloff * 0.00055 * body.mass
          Matter.Body.applyForce(body, body.position, {
            x: (pointer.vx * 0.75 + (dx / dist) * speed * 0.45) * forceScale,
            y: (pointer.vy * 0.75 + (dy / dist) * speed * 0.45) * forceScale,
          })
        }
      }

      pointer.vx *= 0.82
      pointer.vy *= 0.82
    }

    Matter.Events.on(engine, 'beforeUpdate', onBeforeUpdate)

    const runner = Matter.Runner.create()
    let isVisible = false
    let rafId = 0

    const renderScene = () => {
      rafId = requestAnimationFrame(renderScene)
      if (!isVisible) return

      ctx.clearRect(0, 0, arenaWidth, arenaHeight)

      // Grid sutil da arena
      ctx.save()
      ctx.strokeStyle = 'rgba(143, 166, 196, 0.06)'
      ctx.lineWidth = 1
      for (let gx = 48; gx < arenaWidth; gx += 48) {
        ctx.beginPath()
        ctx.moveTo(gx, 0)
        ctx.lineTo(gx, arenaHeight)
        ctx.stroke()
      }
      for (let gy = 48; gy < arenaHeight; gy += 48) {
        ctx.beginPath()
        ctx.moveTo(0, gy)
        ctx.lineTo(arenaWidth, gy)
        ctx.stroke()
      }
      ctx.restore()

      const palette = PHYSICS_PALETTES[paletteIndexRef.current]

      for (const body of createdBodies) {
        const meta = metaMapRef.current.get(body.id)
        if (!meta) continue

        const style = palette.styles[meta.styleIndex % palette.styles.length]

        ctx.save()
        ctx.translate(body.position.x, body.position.y)
        ctx.rotate(body.angle)

        ctx.shadowColor = 'rgba(2, 8, 20, 0.45)'
        ctx.shadowBlur = 14
        ctx.shadowOffsetY = 6

        if (meta.item.shape === 'disc') {
          ctx.beginPath()
          ctx.arc(0, 0, meta.radius, 0, Math.PI * 2)
          ctx.fillStyle = style.bg
          ctx.fill()
          ctx.shadowBlur = 0
          ctx.lineWidth = 1.5
          ctx.strokeStyle = style.border
          ctx.stroke()
        } else {
          drawRoundedRect(ctx, -meta.width / 2, -meta.height / 2, meta.width, meta.height, meta.radius)
          ctx.fillStyle = style.bg
          ctx.fill()
          ctx.shadowBlur = 0
          ctx.lineWidth = 1.5
          ctx.strokeStyle = style.border
          ctx.stroke()
        }

        ctx.fillStyle = style.text
        ctx.font = isMobile
          ? '600 13px "Plus Jakarta Sans", sans-serif'
          : '600 14px "Plus Jakarta Sans", sans-serif'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText(meta.item.label, 0, 1)

        ctx.restore()
      }
    }

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        const nextVisible = Boolean(entry?.isIntersecting)
        if (nextVisible && !isVisible) {
          isVisible = true
          Matter.Runner.run(runner, engine)
        } else if (!nextVisible && isVisible) {
          isVisible = false
          Matter.Runner.stop(runner)
        }
      },
      { threshold: 0.12 }
    )
    intersectionObserver.observe(wrapper)

    const resizeObserver = new ResizeObserver(() => {
      syncCanvasSize()
      Matter.Composite.remove(engine.world, walls)
      walls = createBoundaries(arenaWidth, arenaHeight)
      Matter.Composite.add(engine.world, walls)
    })
    resizeObserver.observe(wrapper)

    renderScene()

    return () => {
      cancelAnimationFrame(rafId)
      intersectionObserver.disconnect()
      resizeObserver.disconnect()
      Matter.Runner.stop(runner)
      Matter.Events.off(engine, 'beforeUpdate', onBeforeUpdate)
      canvas.removeEventListener('pointermove', handlePointerMove)
      canvas.removeEventListener('pointerleave', handlePointerLeave)
      canvas.removeEventListener('pointerdown', handlePointerDown)
      canvas.removeEventListener('pointerup', handlePointerUp)
      Matter.World.clear(engine.world, false)
      Matter.Engine.clear(engine)
    }
  }, [activeItems, isMobile, resetSeed, triggerPaletteCycle])

  const currentPalette = PHYSICS_PALETTES[paletteIndex]

  return (
    <section id="habilidades" className="relative py-24 md:py-32 bg-surface/60 border-y border-white/10">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div>
            <p className="font-mono text-xs tracking-[0.26em] uppercase text-accent mb-3">
              03 / Arsenal Interativo
            </p>
            <h2 className="font-display text-[clamp(1.65rem,6.5vw,3rem)] leading-[1.12] font-bold tracking-tight text-ice">
              Stack com física real
            </h2>
            <p className="mt-3 max-w-xl text-muted text-base md:text-lg">
              {isMobile
                ? 'Toque para trocar a paleta de cores e dê impulso nos blocos com o dedo.'
                : 'Empurre as tecnologias com o cursor, arraste para empilhar ou clique na arena para alternar a paleta cromática.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-ink/80 px-4 py-2">
              <div className="flex items-center -space-x-1">
                {currentPalette.swatches.map((hex) => (
                  <span
                    key={hex}
                    className="h-3.5 w-3.5 rounded-full border border-ink"
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
              <span className="font-mono text-xs text-ice/90">{currentPalette.name}</span>
            </div>

            <button
              type="button"
              onClick={triggerPaletteCycle}
              className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/15 px-4 py-2 font-mono text-xs text-accent hover:bg-accent hover:text-ink transition-colors cursor-pointer"
            >
              <Palette className="h-3.5 w-3.5" />
              Trocar paleta
            </button>

            <button
              type="button"
              onClick={() => setResetSeed((s) => s + 1)}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 font-mono text-xs text-ice/80 hover:border-white/30 hover:text-ice transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reorganizar
            </button>
          </div>
        </div>

        <div
          ref={wrapperRef}
          className="relative overflow-hidden rounded-2xl border border-white/15 bg-ink shadow-[0_30px_80px_rgba(0,0,0,0.45)]"
        >
          <canvas
            ref={canvasRef}
            className="block w-full cursor-grab active:cursor-grabbing touch-pan-y"
          />

          <div className="pointer-events-none absolute top-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-ink/80 backdrop-blur-md px-3 py-1.5 font-mono text-[11px] text-muted">
            <MousePointerClick className="h-3.5 w-3.5 text-accent" />
            <span>
              {isMobile
                ? 'Modo leve mobile • Toque para mudar cores'
                : 'Passe o cursor para empurrar • Clique para mudar a paleta'}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
