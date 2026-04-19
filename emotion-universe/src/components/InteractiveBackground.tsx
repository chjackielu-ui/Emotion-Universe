import { useEffect, useRef } from 'react'

type Point = { x: number; y: number; vx: number; vy: number; r: number; a: number }

interface InteractiveBackgroundProps {
  className?: string
}

export function InteractiveBackground({ className }: InteractiveBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const pointerRef = useRef<{
    x: number
    y: number
    tx: number
    ty: number
    vx: number
    vy: number
    active: boolean
  }>({
    x: 0,
    y: 0,
    tx: 0,
    ty: 0,
    vx: 0,
    vy: 0,
    active: false,
  })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let raf = 0
    let width = 0
    let height = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const particles: Point[] = []
    const particleCount = 92

    const resize = () => {
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const init = () => {
      particles.length = 0
      for (let i = 0; i < particleCount; i += 1) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.18,
          vy: (Math.random() - 0.5) * 0.18,
          r: Math.random() * 1.6 + 0.6,
          a: Math.random() * 0.65 + 0.15,
        })
      }
    }

    resize()
    init()

    const drawGlow = (px: number, py: number) => {
      const grd = ctx.createRadialGradient(px, py, 0, px, py, 150)
      grd.addColorStop(0, 'rgba(138,154,255,0.24)')
      grd.addColorStop(0.32, 'rgba(92,224,210,0.13)')
      grd.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = grd
      ctx.fillRect(0, 0, width, height)
    }

    const loop = () => {
      ctx.clearRect(0, 0, width, height)

      // subtle base fog
      const fog = ctx.createLinearGradient(0, 0, width, height)
      fog.addColorStop(0, 'rgba(14,18,40,0.35)')
      fog.addColorStop(1, 'rgba(8,10,22,0.35)')
      ctx.fillStyle = fog
      ctx.fillRect(0, 0, width, height)

      const p = pointerRef.current
      // fast-follow smoothing (high alpha => more responsive)
      if (p.active) {
        p.x += (p.tx - p.x) * 0.65
        p.y += (p.ty - p.y) * 0.65
      }
      if (p.active) {
        drawGlow(p.x, p.y)
      }

      // update + draw particles
      for (const pt of particles) {
        pt.x += pt.vx
        pt.y += pt.vy

        // wrap
        if (pt.x < -20) pt.x = width + 20
        if (pt.x > width + 20) pt.x = -20
        if (pt.y < -20) pt.y = height + 20
        if (pt.y > height + 20) pt.y = -20

        // cursor attraction (gentle)
        if (p.active) {
          const dx = p.x - pt.x
          const dy = p.y - pt.y
          const dist = Math.sqrt(dx * dx + dy * dy) + 0.001
          const influence = Math.max(0, 1 - dist / 210)
          const force = influence * 0.052
          pt.vx += (dx / dist) * force
          pt.vy += (dy / dist) * force
        }

        // damping
        pt.vx *= 0.982
        pt.vy *= 0.982

        ctx.beginPath()
        ctx.fillStyle = `rgba(226,236,255,${pt.a})`
        ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2)
        ctx.fill()
      }

      // cursor trail lines (very subtle)
      if (p.active) {
        ctx.strokeStyle = 'rgba(138,154,255,0.09)'
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.moveTo(p.x - p.vx * 34, p.y - p.vy * 34)
        ctx.quadraticCurveTo(p.x - p.vx * 16, p.y - p.vy * 16, p.x, p.y)
        ctx.stroke()
      }

      raf = window.requestAnimationFrame(loop)
    }

    raf = window.requestAnimationFrame(loop)

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      const p = pointerRef.current
      p.vx = x - p.tx
      p.vy = y - p.ty
      p.tx = x
      p.ty = y
      p.active = true
    }
    const onLeave = () => {
      pointerRef.current.active = false
    }

    window.addEventListener('resize', resize)
    canvas.addEventListener('pointermove', onPointerMove)
    canvas.addEventListener('pointerleave', onLeave)

    return () => {
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('pointermove', onPointerMove)
      canvas.removeEventListener('pointerleave', onLeave)
      window.cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className={className ?? 'absolute inset-0 h-full w-full'}
      aria-hidden="true"
    />
  )
}

