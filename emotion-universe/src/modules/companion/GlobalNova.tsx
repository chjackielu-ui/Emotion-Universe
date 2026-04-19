import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCompanionStore } from '../../store'
import { CompanionAvatar } from './components/CompanionAvatar'
import type { CompanionPageKey, CompanionStatus } from './types'
import { useNovaFloating } from './useNovaFloating'
import { useNovaSuggestions } from './useNovaSuggestions'

interface GlobalNovaProps {
  page: CompanionPageKey
  status: CompanionStatus
}

export function GlobalNova({ page, status }: GlobalNovaProps) {
  const navigate = useNavigate()
  const floating = useCompanionStore((s) => s.floating)
  const { x, y, side, dragging, suppressClickUntilRef, dragHandlers } = useNovaFloating()
  const [open, setOpen] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [seed, setSeed] = useState(0)
  const showTimerRef = useRef<number | null>(null)
  const hideTimerRef = useRef<number | null>(null)
  const suggestions = useNovaSuggestions(page, seed)

  useEffect(() => {
    return () => {
      if (showTimerRef.current) window.clearTimeout(showTimerRef.current)
      if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current)
    }
  }, [])

  const bubblePositionClass = side === 'right' ? 'right-[98px]' : 'left-[98px]'
  const bubbleTopOffset = useMemo(() => {
    if (typeof window === 'undefined') return 0
    const panelHeight = suggestions.length * 76 + 46
    const maxY = Math.max(92, window.innerHeight - 84 - 30)
    const currentY = Math.min(maxY, Math.max(92, floating.y * maxY))
    const clampedTop = Math.min(window.innerHeight - panelHeight - 12, Math.max(12, currentY - 12))
    return clampedTop - currentY
  }, [floating.y, suggestions.length])
  const bubbleAnchorStyle = useMemo(
    () => ({
      top: bubbleTopOffset,
      transformOrigin: side === 'right' ? 'right center' : 'left center',
    }),
    [bubbleTopOffset, side],
  )

  const revealSuggestions = () => {
    if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current)
    if (showTimerRef.current) window.clearTimeout(showTimerRef.current)
    showTimerRef.current = window.setTimeout(() => {
      setSeed((prev) => prev + 1)
      setOpen(true)
    }, 180)
  }

  const hideSuggestions = () => {
    if (showTimerRef.current) window.clearTimeout(showTimerRef.current)
    hideTimerRef.current = window.setTimeout(() => setOpen(false), 180)
  }

  return (
    <motion.div
      style={{ x, y }}
      className="pointer-events-auto fixed left-0 top-0 z-40"
      onPointerDown={dragHandlers.onPointerDown}
      onPointerMove={dragHandlers.onPointerMove}
      onPointerUp={dragHandlers.onPointerUp}
      onPointerLeave={() => {
        dragHandlers.onPointerLeave()
        setHovered(false)
        hideSuggestions()
      }}
      onMouseEnter={() => {
        setHovered(true)
        revealSuggestions()
      }}
      onMouseLeave={() => {
        setHovered(false)
        hideSuggestions()
      }}
    >
      <motion.div
        animate={
          dragging
            ? { scale: 1.08, filter: 'drop-shadow(0 0 26px var(--glow-color))' }
            : hovered
              ? { scale: 1.04, filter: 'drop-shadow(0 0 20px var(--glow-color))' }
              : { scale: 1, filter: 'drop-shadow(0 0 12px transparent)' }
        }
        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
        onClick={() => {
          if (Date.now() <= suppressClickUntilRef.current) return
          setSeed((prev) => prev + 1)
          setOpen((prev) => !prev)
        }}
      >
        <CompanionAvatar mode="embedded" page={page} status={status} autoBubble={false} />
      </motion.div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, x: side === 'right' ? 10 : -10, scale: 0.97 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: side === 'right' ? 8 : -8, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className={`absolute ${bubblePositionClass} top-0 w-72`}
            style={bubbleAnchorStyle}
            onMouseEnter={() => {
              if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current)
            }}
            onMouseLeave={hideSuggestions}
          >
            <div className="eu-glass rounded-[16px] border border-[var(--border-color)] p-3 shadow-[var(--shadow-soft)]">
              <p className="mb-2 text-xs font-medium text-[color:var(--text-primary)]">Nova 的轻建议</p>
              <div className="space-y-2">
                {suggestions.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className="eu-hover-glow w-full rounded-[12px] border border-[var(--border-color)] bg-[var(--surface-overlay)] px-3 py-2 text-left transition hover:-translate-y-0.5"
                    onClick={() => {
                      setOpen(false)
                      navigate(item.route)
                    }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-medium text-[color:var(--text-primary)]">{item.title}</p>
                      {item.tag ? (
                        <span className="rounded-full border border-[var(--border-color)] px-2 py-0.5 text-[10px] text-[color:var(--text-muted)]">
                          {item.tag}
                        </span>
                      ) : null}
                    </div>
                    {item.description ? <p className="mt-1 text-xs text-[color:var(--text-secondary)]">{item.description}</p> : null}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.div>
  )
}

