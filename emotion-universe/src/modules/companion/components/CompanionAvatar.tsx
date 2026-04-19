/* eslint-disable react-hooks/set-state-in-effect */
import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { cn } from '../../../utils/cn'
import { getCompanionDialogues } from '../dialogues'
import type { CompanionMode, CompanionPageKey, CompanionStatus } from '../types'

interface CompanionAvatarProps {
  mode?: CompanionMode
  page: CompanionPageKey
  status?: CompanionStatus
  message?: string
  autoBubble?: boolean
  className?: string
}

const statusVisual: Record<CompanionStatus, { glow: string; core: string }> = {
  default: { glow: 'from-indigo-300/45 to-violet-400/25', core: 'bg-indigo-100/80' },
  happy: { glow: 'from-amber-300/45 to-orange-400/25', core: 'bg-amber-100/85' },
  calm: { glow: 'from-cyan-300/45 to-blue-400/25', core: 'bg-cyan-100/85' },
  anxious: { glow: 'from-violet-300/45 to-indigo-500/25', core: 'bg-violet-100/85' },
  sad: { glow: 'from-blue-300/45 to-slate-500/25', core: 'bg-blue-100/80' },
  tired: { glow: 'from-teal-300/40 to-slate-500/25', core: 'bg-teal-100/80' },
  cheering: { glow: 'from-rose-300/45 to-pink-500/25', core: 'bg-rose-100/85' },
  sleeping: { glow: 'from-indigo-300/35 to-slate-600/25', core: 'bg-indigo-100/70' },
}

export function CompanionAvatar({
  mode = 'embedded',
  page,
  status = 'default',
  message,
  autoBubble = true,
  className,
}: CompanionAvatarProps) {
  const [bubbleText, setBubbleText] = useState<string | null>(message ?? null)
  const [visible, setVisible] = useState(Boolean(message))
  const dialogues = useMemo(() => getCompanionDialogues(page, status), [page, status])

  useEffect(() => {
    if (message) {
      setBubbleText(message)
      setVisible(true)
      return
    }
    if (!autoBubble) {
      setVisible(false)
      return
    }

    let index = 0
    const showBubble = () => {
      const text = dialogues[index % dialogues.length]
      setBubbleText(text)
      setVisible(true)
      window.setTimeout(() => setVisible(false), 3200)
      index += 1
    }

    showBubble()
    const timer = window.setInterval(showBubble, 8600)
    return () => window.clearInterval(timer)
  }, [message, autoBubble, dialogues])

  const visual = statusVisual[status]

  return (
    <div
      className={cn(
        mode === 'floating' ? 'pointer-events-auto fixed bottom-6 right-6 z-30' : 'relative inline-flex',
        className,
      )}
    >
      <div className="relative">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="relative"
        >
          <motion.div
            animate={{ y: [0, -6, 0], scale: [1, 1.03, 1] }}
            transition={{ duration: 4.4, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
            className="relative h-[84px] w-[84px]"
          >
            <span className={`absolute inset-0 rounded-full bg-gradient-to-br ${visual.glow} blur-[16px]`} />
            <span className="absolute inset-[8px] rounded-full border border-white/35 bg-white/12 backdrop-blur-sm" />
            <span className={cn('absolute inset-[18px] rounded-full', visual.core)} />
            <span className="absolute inset-x-[25px] top-[30px] h-1.5 rounded-full bg-slate-700/80" />
            <span className="absolute inset-x-[26px] top-[40px] h-1 rounded-full bg-slate-700/55" />
          </motion.div>
        </motion.div>

        <AnimatePresence>
          {visible && bubbleText ? (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.97 }}
              transition={{ duration: 0.2 }}
              className={cn(
                'eu-glass absolute right-[92px] top-2 w-52 rounded-[14px] px-3 py-2',
                mode === 'embedded' ? 'right-[96px]' : '',
              )}
            >
              <p className="text-xs leading-relaxed text-[color:var(--text-secondary)]">{bubbleText}</p>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  )
}
