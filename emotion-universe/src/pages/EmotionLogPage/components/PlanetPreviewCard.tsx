import { motion } from 'framer-motion'
import { EMOTION_OPTIONS } from '../../../modules/emotion/constants'
import type { EmotionKind } from '../../../modules/emotion/types'

interface PlanetPreviewCardProps {
  emotion: EmotionKind | null
  intensity: number
}

export function PlanetPreviewCard({ emotion, intensity }: PlanetPreviewCardProps) {
  const meta = EMOTION_OPTIONS.find((item) => item.key === emotion)
  const title = meta ? `${meta.label}星球` : '待命星球'
  const glowClass = meta?.auraClass ?? 'from-indigo-300/35 to-cyan-400/20'
  const scale = 0.85 + intensity / 500

  return (
    <article className="eu-glass relative overflow-hidden rounded-[18px] p-4">
      <span className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${glowClass} opacity-80`} />
      <div className="relative z-10 flex items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="eu-caption">今日情绪星球预览</p>
          <h3 className="text-lg font-semibold">{title}</h3>
          <p className="eu-body">情绪强度：{intensity} / 100</p>
        </div>
        <motion.div
          className="relative h-24 w-24 rounded-full bg-white/20 shadow-[0_0_45px_rgba(148,163,255,0.55)]"
          animate={{ rotate: 360 }}
          transition={{ duration: 16, ease: 'linear', repeat: Number.POSITIVE_INFINITY }}
          style={{ scale }}
        >
          <span className="absolute inset-2 rounded-full border border-white/35" />
          <span className="absolute -inset-2 rounded-full border border-white/20" />
        </motion.div>
      </div>
    </article>
  )
}
