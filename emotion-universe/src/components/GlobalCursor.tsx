import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'

type CursorVariant = 'default' | 'button' | 'card' | 'input'

function getVariantFromTarget(target: EventTarget | null): CursorVariant {
  if (!(target instanceof Element)) return 'default'
  const el = target.closest('[data-cursor]')
  const v = el?.getAttribute('data-cursor')
  if (v === 'button' || v === 'card' || v === 'input') return v

  if (target.closest('button,a')) return 'button'
  if (target.closest('input,textarea')) return 'input'
  return 'default'
}

export function GlobalCursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)

  // dot should be very responsive (close to system cursor)
  const sx = useSpring(x, { stiffness: 1400, damping: 36, mass: 0.2 })
  const sy = useSpring(y, { stiffness: 1400, damping: 36, mass: 0.2 })

  // ring slightly behind but still tight
  const rx = useSpring(x, { stiffness: 520, damping: 34, mass: 0.35 })
  const ry = useSpring(y, { stiffness: 520, damping: 34, mass: 0.35 })

  const [visible, setVisible] = useState(false)
  const [variant, setVariant] = useState<CursorVariant>('default')

  useEffect(() => {
    document.body.classList.add('eu-cursor-hidden')
    const onMove = (e: MouseEvent) => {
      setVisible(true)
      x.set(e.clientX)
      y.set(e.clientY)
    }
    const onLeave = () => setVisible(false)
    const onOver = (e: MouseEvent) => setVariant(getVariantFromTarget(e.target))

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseout', onLeave)
    window.addEventListener('mouseover', onOver, { passive: true })

    return () => {
      document.body.classList.remove('eu-cursor-hidden')
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseout', onLeave)
      window.removeEventListener('mouseover', onOver)
    }
  }, [x, y])

  const ring = useMemo(() => {
    if (variant === 'button') return { size: 44, opacity: 0.9, blur: 14, scale: 1.18 }
    if (variant === 'card') return { size: 56, opacity: 0.78, blur: 18, scale: 1.25 }
    if (variant === 'input') return { size: 36, opacity: 0.85, blur: 12, scale: 0.92 }
    return { size: 46, opacity: 0.75, blur: 16, scale: 1 }
  }, [variant])

  if (!visible) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-[80]">
      {/* ring */}
      <motion.div
        style={{ x: rx, y: ry }}
        className="absolute left-0 top-0"
        aria-hidden="true"
      >
        <div
          style={{
            width: ring.size,
            height: ring.size,
            transform: `translate(-50%,-50%) scale(${ring.scale})`,
            filter: `blur(${ring.blur}px)`,
            opacity: ring.opacity,
            background: 'var(--cursor-ring-gradient)',
          }}
          className="rounded-full"
        />
      </motion.div>

      {/* dot */}
      <motion.div style={{ x: sx, y: sy }} className="absolute left-0 top-0" aria-hidden="true">
        <div
          style={{ transform: 'translate(-50%,-50%)' }}
          className="h-2.5 w-2.5 rounded-full bg-[var(--cursor-dot)] shadow-[0_0_22px_var(--cursor-shadow)]"
        />
      </motion.div>
    </div>
  )
}

