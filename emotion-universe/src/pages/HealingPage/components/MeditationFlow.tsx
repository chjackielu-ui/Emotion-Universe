import { motion } from 'framer-motion'
import { Button, Tag } from '../../../components/ui'

interface MeditationFlowProps {
  stepText: string
  stepHint: string
  stepIndex: number
  totalSteps: number
  onSkip: () => void
  onEnd: () => void
  onRestart: () => void
}

export function MeditationFlow({
  stepText,
  stepHint,
  stepIndex,
  totalSteps,
  onSkip,
  onEnd,
  onRestart,
}: MeditationFlowProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.985 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.985 }}
      transition={{ duration: 0.28, ease: 'easeOut' }}
      className="relative overflow-hidden rounded-[22px] border border-[var(--border-color)] bg-[var(--card-bg)] p-6 shadow-[var(--shadow-soft)]"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,var(--glow-color),transparent_58%)] opacity-80" />
      <div className="relative z-10 space-y-5 text-center">
        <div className="flex items-center justify-center gap-2">
          <Tag>冥想引导</Tag>
          <Tag>{stepIndex + 1} / {totalSteps}</Tag>
        </div>

        <div className="mx-auto flex h-48 w-48 items-center justify-center rounded-full border border-[var(--card-inner-border)] bg-[var(--surface-overlay)]">
          <motion.div
            className="h-28 w-28 rounded-full"
            style={{ background: 'radial-gradient(circle at 35% 35%, rgba(255,255,255,0.24), var(--glow-color), transparent 75%)' }}
            animate={{ scale: [0.96, 1.04, 0.96], opacity: [0.72, 1, 0.72] }}
            transition={{ duration: 4.2, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
          />
        </div>

        <div className="space-y-2">
          <p className="text-2xl font-semibold text-[color:var(--text-primary)]">{stepText}</p>
          <p className="eu-body">{stepHint}</p>
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          <Button variant="secondary" onClick={onSkip}>
            跳过
          </Button>
          <Button variant="ghost" onClick={onRestart}>
            重来
          </Button>
          <Button variant="ghost" onClick={onEnd}>
            提前结束
          </Button>
        </div>
      </div>
    </motion.div>
  )
}

