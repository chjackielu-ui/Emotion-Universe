import { motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'

type Phase = '吸气' | '停顿' | '呼气'

interface BreathingGuideProps {
  inhaleSeconds?: number
  holdSeconds?: number
  exhaleSeconds?: number
}

export function BreathingGuide({ inhaleSeconds = 4, holdSeconds = 2, exhaleSeconds = 6 }: BreathingGuideProps) {
  const sequence = useMemo(
    () => [
      { phase: '吸气' as Phase, seconds: inhaleSeconds, scale: 1.18 },
      { phase: '停顿' as Phase, seconds: holdSeconds, scale: 1.18 },
      { phase: '呼气' as Phase, seconds: exhaleSeconds, scale: 0.92 },
    ],
    [inhaleSeconds, holdSeconds, exhaleSeconds],
  )

  const [index, setIndex] = useState(0)
  const current = sequence[index]

  useEffect(() => {
    const timer = window.setTimeout(() => setIndex((v) => (v + 1) % sequence.length), current.seconds * 1000)
    return () => window.clearTimeout(timer)
  }, [current.seconds, sequence.length])

  return (
    <div className="eu-glass relative overflow-hidden rounded-[22px] p-5">
      <div className="pointer-events-none absolute -left-14 -top-14 h-44 w-44 rounded-full bg-cyan-400/15 blur-[90px]" />
      <div className="pointer-events-none absolute -right-10 bottom-0 h-40 w-40 rounded-full bg-violet-400/12 blur-[90px]" />

      <div className="relative z-10 flex flex-col items-center gap-3 text-center">
        <p className="text-sm font-medium text-[color:var(--text-secondary)]">呼吸引导</p>
        <p className="eu-caption">跟随节奏：吸气 → 停顿 → 呼气</p>

        <motion.div
          key={current.phase}
          className="relative mt-2 flex h-44 w-44 items-center justify-center rounded-full"
          initial={{ opacity: 0.8 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            className="absolute inset-0 rounded-full bg-gradient-to-br from-indigo-300/35 to-cyan-300/20 blur-[18px]"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 3.2, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute inset-3 rounded-full border border-white/18 bg-white/6 backdrop-blur"
            animate={{ scale: current.scale }}
            transition={{ duration: current.seconds, ease: 'easeInOut' }}
          />
          <div className="relative z-10 space-y-1">
            <p className="text-xl font-semibold text-[color:var(--text-primary)]">{current.phase}</p>
            <p className="eu-caption">{current.seconds} 秒</p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

