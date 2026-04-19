import { animate, useMotionValue } from 'framer-motion'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useCompanionStore, type NovaSide } from '../../store/companionStore'

const NOVA_SIZE = 84
const EDGE_MARGIN = 20
const TOP_SAFE = 92
const BOTTOM_SAFE = 30
const CLICK_THRESHOLD = 8

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function getViewportBounds() {
  const maxX = Math.max(EDGE_MARGIN, window.innerWidth - NOVA_SIZE - EDGE_MARGIN)
  const maxY = Math.max(TOP_SAFE, window.innerHeight - NOVA_SIZE - BOTTOM_SAFE)
  return { maxX, maxY }
}

function getEdgeX(side: NovaSide) {
  const { maxX } = getViewportBounds()
  return side === 'left' ? EDGE_MARGIN : maxX
}

export function useNovaFloating() {
  const floating = useCompanionStore((s) => s.floating)
  const setFloating = useCompanionStore((s) => s.setFloating)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const side = floating.side
  const [dragging, setDragging] = useState(false)
  const [isPointerDown, setIsPointerDown] = useState(false)
  const suppressClickUntilRef = useRef(0)
  const dragStartRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 })

  useEffect(() => {
    const { maxY } = getViewportBounds()
    const nextY = clamp(floating.y * maxY, TOP_SAFE, maxY)
    x.set(getEdgeX(side))
    y.set(nextY)
  }, [side, floating.y, x, y])

  useEffect(() => {
    const onResize = () => {
      const { maxY } = getViewportBounds()
      const correctedY = clamp(y.get(), TOP_SAFE, maxY)
      const currentSide = side
      x.set(getEdgeX(currentSide))
      y.set(correctedY)
      setFloating({ side: currentSide, y: maxY === 0 ? 0.5 : correctedY / maxY })
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [setFloating, side, x, y])

  const dragHandlers = useMemo(
    () => ({
      onPointerDown: (event: React.PointerEvent<HTMLDivElement>) => {
        setIsPointerDown(true)
        dragStartRef.current = { x: event.clientX, y: event.clientY }
      },
      onPointerMove: (event: React.PointerEvent<HTMLDivElement>) => {
        if (!isPointerDown) return
        const deltaX = event.clientX - dragStartRef.current.x
        const deltaY = event.clientY - dragStartRef.current.y
        if (!dragging && Math.hypot(deltaX, deltaY) > CLICK_THRESHOLD) {
          setDragging(true)
        }
        if (!dragging && Math.hypot(deltaX, deltaY) <= CLICK_THRESHOLD) {
          return
        }
        const { maxX, maxY } = getViewportBounds()
        x.set(clamp(x.get() + event.movementX, EDGE_MARGIN, maxX))
        y.set(clamp(y.get() + event.movementY, TOP_SAFE, maxY))
      },
      onPointerUp: () => {
        if (!isPointerDown) return
        setIsPointerDown(false)
        const { maxY } = getViewportBounds()
        const currentX = x.get()
        const currentY = clamp(y.get(), TOP_SAFE, maxY)
        const nextSide: NovaSide = currentX < window.innerWidth / 2 ? 'left' : 'right'
        const targetX = getEdgeX(nextSide)
        animate(x, targetX, { type: 'spring', stiffness: 430, damping: 32 })
        animate(y, currentY, { type: 'spring', stiffness: 380, damping: 30 })
        setFloating({ side: nextSide, y: maxY === 0 ? 0.5 : currentY / maxY })
        if (dragging) {
          suppressClickUntilRef.current = Date.now() + 220
        }
        setDragging(false)
      },
      onPointerLeave: () => {
        if (isPointerDown) {
          setIsPointerDown(false)
          setDragging(false)
        }
      },
    }),
    [dragging, isPointerDown, setFloating, x, y],
  )

  return {
    x,
    y,
    side,
    dragging,
    suppressClickUntilRef,
    dragHandlers,
  }
}

