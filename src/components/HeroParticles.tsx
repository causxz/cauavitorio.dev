import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { useDeviceProfile } from '../hooks/useDeviceProfile'

interface HeroParticlesProps {
  lightMode: boolean
  onCountChange?: (count: number) => void
}

const TRAIL_LENGTH = 16

const VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec3 uTrailPos[${TRAIL_LENGTH}];
  uniform float uTrailEnergy[${TRAIL_LENGTH}];
  uniform float uMouseSpeed;

  attribute vec3 aRandomDir;
  attribute float aColorMix;
  attribute float aSize;

  varying float vColorMix;
  varying float vHeat;
  varying float vAlpha;

  void main() {
    vec3 basePos = position;

    // Respiração orgânica sutil da escultura 3D
    float breath = sin(uTime * 0.75 + basePos.x * 1.15 + basePos.y * 0.85) * 0.045;
    vec3 pos = basePos + normalize(basePos + vec3(0.0001)) * breath;

    float totalDisplacement = 0.0;
    vec3 pushVector = vec3(0.0);

    for (int i = 0; i < ${TRAIL_LENGTH}; i++) {
      float energy = uTrailEnergy[i];
      if (energy > 0.002) {
        vec3 diff = pos - uTrailPos[i];
        float dist = length(diff);
        float radius = 1.65;
        float influence = smoothstep(radius, 0.0, dist) * energy;

        if (influence > 0.001) {
          vec3 radialDir = dist > 0.001 ? diff / dist : aRandomDir;
          vec3 swirl = cross(radialDir, vec3(0.0, 0.0, 1.0));
          vec3 combinedDir = normalize(radialDir * 0.85 + aRandomDir * 0.95 + swirl * 0.45);
          float strength = influence * (1.2 + uMouseSpeed * 0.45);
          pushVector += combinedDir * strength;
          totalDisplacement += influence;
        }
      }
    }

    pos += pushVector;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float clampHeat = clamp(totalDisplacement * 0.9, 0.0, 1.0);
    float basePointSize = aSize * (1.0 + clampHeat * 0.75) * uPixelRatio;
    gl_PointSize = clamp(basePointSize * (13.0 / max(-mvPosition.z, 1.0)), 1.0, 12.0);

    vColorMix = aColorMix;
    vHeat = clampHeat;
    vAlpha = clamp(0.45 + aColorMix * 0.35 + clampHeat * 0.35, 0.2, 1.0);
  }
`

const FRAGMENT_SHADER = /* glsl */ `
  varying float vColorMix;
  varying float vHeat;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float dist = length(uv);
    if (dist > 0.5) discard;

    float softEdge = smoothstep(0.5, 0.06, dist);

    vec3 deepBlue = vec3(0.08, 0.32, 0.68);
    vec3 oceanCyan = vec3(0.22, 0.68, 0.96);
    vec3 warmOrange = vec3(1.0, 0.48, 0.0);
    vec3 hotAmber = vec3(1.0, 0.74, 0.34);

    vec3 baseColor = mix(deepBlue, oceanCyan, smoothstep(0.0, 0.72, vColorMix));
    baseColor = mix(baseColor, warmOrange, smoothstep(0.72, 1.0, vColorMix));

    vec3 displacedColor = mix(warmOrange, hotAmber, vHeat);
    vec3 finalColor = mix(baseColor, displacedColor, smoothstep(0.05, 0.75, vHeat));

    gl_FragColor = vec4(finalColor, softEdge * vAlpha);
  }
`

function buildSculptureGeometry(count: number): THREE.BufferGeometry {
  const positions = new Float32Array(count * 3)
  const randomDirs = new Float32Array(count * 3)
  const colorMix = new Float32Array(count)
  const sizes = new Float32Array(count)

  // Nó toroidal 3D (p=2, q=3) + halo estelar sutil
  const p = 2
  const q = 3
  const majorR = 1.68
  const minorR = 0.62

  for (let i = 0; i < count; i++) {
    const idx3 = i * 3

    // 88% na escultura principal, 12% em campo orbital envolvente
    if (i < count * 0.88) {
      const u = Math.random() * Math.PI * 2
      const v = Math.random() * Math.PI * 2
      const radialJitter = Math.pow(Math.random(), 0.55) * 0.48

      const cosQu = Math.cos(q * u)
      const sinQu = Math.sin(q * u)
      const cosPu = Math.cos(p * u)
      const sinPu = Math.sin(p * u)

      const r = majorR + minorR * cosQu
      const cx = r * cosPu
      const cy = r * sinPu
      const cz = minorR * sinQu

      // Vetor normal aproximado ao tubo para distribuir volume 3D
      const nx = Math.cos(v) * cosPu - Math.sin(v) * sinPu * 0.4
      const ny = Math.cos(v) * sinPu + Math.sin(v) * cosPu * 0.4
      const nz = Math.sin(v)

      positions[idx3] = cx + nx * radialJitter
      positions[idx3 + 1] = cy + ny * radialJitter
      positions[idx3 + 2] = cz + nz * radialJitter

      colorMix[i] = Math.min(1, Math.max(0, 0.25 + 0.5 * (0.5 + 0.5 * sinQu) + (radialJitter / 0.48) * 0.3))
      sizes[i] = 1.15 + Math.random() * 1.45
    } else {
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const radius = 2.2 + Math.random() * 2.1

      positions[idx3] = radius * Math.sin(phi) * Math.cos(theta)
      positions[idx3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.75
      positions[idx3 + 2] = radius * Math.cos(phi) * 0.85

      colorMix[i] = Math.random() * 0.65
      sizes[i] = 0.85 + Math.random() * 1.1
    }

    // Direção de dispersão unitária por partícula
    const dx = Math.random() * 2 - 1
    const dy = Math.random() * 2 - 1
    const dz = Math.random() * 2 - 1
    const len = Math.hypot(dx, dy, dz) || 1
    randomDirs[idx3] = dx / len
    randomDirs[idx3 + 1] = dy / len
    randomDirs[idx3 + 2] = dz / len
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geometry.setAttribute('aRandomDir', new THREE.BufferAttribute(randomDirs, 3))
  geometry.setAttribute('aColorMix', new THREE.BufferAttribute(colorMix, 1))
  geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1))

  return geometry
}

export function HeroParticles({ lightMode, onCountChange }: HeroParticlesProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const { isMobile, isTablet, prefersReducedMotion } = useDeviceProfile()
  const [webglFailed, setWebglFailed] = useState(false)

  const particleCount = lightMode || isMobile ? 18_000 : isTablet ? 45_000 : 100_000

  useEffect(() => {
    onCountChange?.(particleCount)
  }, [particleCount, onCountChange])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let renderer: THREE.WebGLRenderer | null = null
    let geometry: THREE.BufferGeometry | null = null
    let material: THREE.ShaderMaterial | null = null
    let animId = 0
    let isVisible = true

    try {
      const width = container.clientWidth || window.innerWidth
      const height = container.clientHeight || window.innerHeight
      const pixelRatio = Math.min(window.devicePixelRatio || 1, isMobile || lightMode ? 1.25 : 2)

      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100)
      camera.position.set(0, 0, isMobile ? 7.6 : 6.2)

      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: true,
        powerPreference: 'high-performance',
      })
      renderer.setPixelRatio(pixelRatio)
      renderer.setSize(width, height)
      renderer.setClearColor(0x000000, 0)
      container.innerHTML = ''
      container.appendChild(renderer.domElement)

      geometry = buildSculptureGeometry(particleCount)

      const trailPos: THREE.Vector3[] = Array.from(
        { length: TRAIL_LENGTH },
        () => new THREE.Vector3(99, 99, 99)
      )
      const trailEnergy: number[] = Array.from({ length: TRAIL_LENGTH }, () => 0)

      material = new THREE.ShaderMaterial({
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uPixelRatio: { value: pixelRatio },
          uTrailPos: { value: trailPos },
          uTrailEnergy: { value: trailEnergy },
          uMouseSpeed: { value: 0 },
        },
      })

      const points = new THREE.Points(geometry, material)
      // Desloca escultura levemente para a direita no desktop para equilibrar o layout editorial
      points.position.set(isMobile ? 0 : 1.45, isMobile ? 0.35 : 0.05, 0)
      scene.add(points)

      const raycaster = new THREE.Raycaster()
      const pointerNdc = new THREE.Vector2(99, 99)
      const hitPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0)
      const worldHit = new THREE.Vector3()
      const localHit = new THREE.Vector3()
      const prevHit = new THREE.Vector3()

      let trailIndex = 0
      let hasPrevHit = false
      let smoothedSpeed = 0

      const pushTrailPoint = (clientX: number, clientY: number) => {
        const rect = container.getBoundingClientRect()
        if (rect.width === 0 || rect.height === 0) return

        pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1
        pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1

        raycaster.setFromCamera(pointerNdc, camera)
        if (raycaster.ray.intersectPlane(hitPlane, worldHit)) {
          localHit.copy(worldHit)
          points.worldToLocal(localHit)

          const speed = hasPrevHit ? Math.min(localHit.distanceTo(prevHit) * 14, 3.2) : 0.8
          smoothedSpeed = smoothedSpeed * 0.65 + speed * 0.35
          prevHit.copy(localHit)
          hasPrevHit = true

          trailPos[trailIndex].copy(localHit)
          trailEnergy[trailIndex] = Math.min(1.35, 0.72 + smoothedSpeed * 0.28)
          trailIndex = (trailIndex + 1) % TRAIL_LENGTH
        }
      }

      const handlePointerMove = (e: PointerEvent) => {
        pushTrailPoint(e.clientX, e.clientY)
      }

      const handlePointerLeave = () => {
        hasPrevHit = false
      }

      window.addEventListener('pointermove', handlePointerMove, { passive: true })
      window.addEventListener('pointerleave', handlePointerLeave, { passive: true })

      const resizeObserver = new ResizeObserver(() => {
        if (!renderer || !container) return
        const nextW = container.clientWidth || window.innerWidth
        const nextH = container.clientHeight || window.innerHeight
        camera.aspect = nextW / nextH
        camera.updateProjectionMatrix()
        renderer.setSize(nextW, nextH)
      })
      resizeObserver.observe(container)

      const intersectionObserver = new IntersectionObserver(
        (entries) => {
          const entry = entries[0]
          isVisible = Boolean(entry?.isIntersecting)
        },
        { threshold: 0.02 }
      )
      intersectionObserver.observe(container)

      const clock = new THREE.Clock()

      const animate = () => {
        animId = requestAnimationFrame(animate)
        if (!isVisible || !renderer || !material) return

        const dt = Math.min(clock.getDelta(), 0.05)
        const elapsed = clock.elapsedTime

        material.uniforms.uTime.value = prefersReducedMotion ? 0 : elapsed
        smoothedSpeed *= Math.pow(0.06, dt)
        material.uniforms.uMouseSpeed.value = smoothedSpeed

        for (let i = 0; i < TRAIL_LENGTH; i++) {
          if (trailEnergy[i] > 0.001) {
            trailEnergy[i] *= Math.pow(0.045, dt)
          } else {
            trailEnergy[i] = 0
          }
        }

        if (!prefersReducedMotion) {
          points.rotation.y = elapsed * 0.14
          points.rotation.x = Math.sin(elapsed * 0.25) * 0.22
          points.rotation.z = Math.cos(elapsed * 0.18) * 0.1
        }

        renderer.render(scene, camera)
      }

      animate()
      setWebglFailed(false)

      return () => {
        cancelAnimationFrame(animId)
        window.removeEventListener('pointermove', handlePointerMove)
        window.removeEventListener('pointerleave', handlePointerLeave)
        resizeObserver.disconnect()
        intersectionObserver.disconnect()
        geometry?.dispose()
        material?.dispose()
        if (renderer) {
          renderer.dispose()
          if (renderer.domElement.parentNode === container) {
            container.removeChild(renderer.domElement)
          }
        }
      }
    } catch {
      setWebglFailed(true)
    }
  }, [particleCount, isMobile, lightMode, prefersReducedMotion])

  if (webglFailed) {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_72%_45%,rgba(30,99,168,0.28),transparent_52%),radial-gradient(circle_at_60%_55%,rgba(255,122,0,0.16),transparent_45%)]"
      />
    )
  }

  return <div ref={containerRef} aria-hidden="true" className="absolute inset-0 pointer-events-none" />
}
