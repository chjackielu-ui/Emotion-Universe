import { motion } from 'framer-motion'

type BreathingPhase = 'inhale' | 'hold' | 'exhale'
type BreathingStatus = 'idle' | 'running' | 'paused' | 'finished'

interface BreathingVisualizerProps {
  phase: BreathingPhase
  phaseProgress: number
  secondsRemaining: number
  currentRound: number
  totalRounds: number
  status: BreathingStatus
}

const phaseLabels: Record<BreathingPhase, string> = {
  inhale: '吸气',
  hold: '停顿',
  exhale: '呼气',
}

function getCircleMetrics(progress: number) {
  const radius = 68
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference * (1 - progress)
  return { radius, circumference, strokeDashoffset }
}

export function BreathingVisualizer({
  phase,
  phaseProgress,
  secondsRemaining,
  currentRound,
  totalRounds,
  status,
}: BreathingVisualizerProps) {
  const clampedProgress = Math.min(1, Math.max(0, phaseProgress))
  const { radius, circumference, strokeDashoffset } = getCircleMetrics(clampedProgress)
  const phaseLabel = phaseLabels[phase]
  const sphereScale = phase === 'inhale' ? 1 + clampedProgress * 0.2 : phase === 'hold' ? 1.2 : 1.2 - clampedProgress * 0.28
  const glowOpacity = phase === 'exhale' ? 0.18 : 0.28

  return (
    <div className="relative flex flex-col items-center gap-4 text-center">
      <div className="relative h-[230px] w-[230px]">
        <motion.div
          className="absolute inset-[24px] rounded-full"
          style={{
            background:
              'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.28), var(--glow-color), transparent 78%)',
            opacity: glowOpacity,
          }}
          animate={{ scale: [1, 1.03, 1] }}
          transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
        />

        <svg className="absolute inset-0 -rotate-90" viewBox="0 0 180 180" aria-hidden="true">
          <circle
            cx="90"
            cy="90"
            r={radius}
            fill="none"
            stroke="var(--border-color)"
            strokeOpacity="0.25"
            strokeWidth="8"
          />
          <circle
            cx="90"
            cy="90"
            r={radius}
            fill="none"
            stroke="var(--primary)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
          />
        </svg>

        <motion.div
          className="absolute inset-[38px] flex items-center justify-center rounded-full border border-[var(--card-inner-border)] bg-[var(--surface-overlay)]"
          animate={{ scale: sphereScale }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
        >
          <div className="space-y-1">
            <p className="text-sm font-medium text-[color:var(--text-secondary)]">当前阶段</p>
            <p className="text-2xl font-semibold text-[color:var(--text-primary)]">{phaseLabel}</p>
            <p className="text-3xl font-semibold text-[color:var(--text-primary)]">{secondsRemaining}s</p>
          </div>
        </motion.div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <span className="rounded-full border border-[var(--border-color)] bg-[var(--surface-overlay)] px-3 py-1 text-xs text-[color:var(--text-secondary)]">
          轮次 {Math.min(currentRound, totalRounds)} / {totalRounds}
        </span>
        <span className="rounded-full border border-[var(--border-color)] bg-[var(--surface-overlay)] px-3 py-1 text-xs text-[color:var(--text-secondary)]">
          状态 {status === 'idle' ? '未开始' : status === 'running' ? '运行中' : status === 'paused' ? '已暂停' : '已完成'}
        </span>
      </div>
    </div>
  )
}

