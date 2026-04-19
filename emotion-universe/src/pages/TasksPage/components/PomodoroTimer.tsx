import { motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { Button, Tag } from '../../../components/ui'

interface PomodoroTimerProps {
  onFinish?: () => void
}

const defaultSeconds = 25 * 60

function format(seconds: number) {
  const mm = Math.floor(seconds / 60)
  const ss = seconds % 60
  return `${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`
}

export function PomodoroTimer({ onFinish }: PomodoroTimerProps) {
  const [secondsLeft, setSecondsLeft] = useState(defaultSeconds)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    if (!running) return
    const timer = window.setInterval(() => {
      setSecondsLeft((current) => {
        if (current <= 1) {
          window.clearInterval(timer)
          setRunning(false)
          onFinish?.()
          return defaultSeconds
        }
        return current - 1
      })
    }, 1000)
    return () => window.clearInterval(timer)
  }, [running, onFinish])

  const progress = useMemo(() => 1 - secondsLeft / defaultSeconds, [secondsLeft])

  return (
    <div className="eu-glass relative overflow-hidden rounded-[18px] p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-base font-semibold text-[color:var(--text-primary)]">专注计时器</h3>
        <Tag>{running ? '进行中' : '待开始'}</Tag>
      </div>
      <div className="flex items-center justify-between gap-3">
        <div className="space-y-1">
          <p className="text-3xl font-semibold text-[color:var(--text-primary)]">{format(secondsLeft)}</p>
          <p className="eu-caption">一轮 25 分钟，专注做一件小事。</p>
        </div>
        <div className="relative h-16 w-16">
          <motion.div
            className="absolute inset-0 rounded-full border border-white/15"
            style={{
              background: `conic-gradient(rgba(138,154,255,0.85) ${progress * 360}deg, rgba(255,255,255,0.06) 0deg)`,
            }}
            animate={{ rotate: running ? 360 : 0 }}
            transition={{ duration: 12, repeat: running ? Number.POSITIVE_INFINITY : 0, ease: 'linear' }}
          />
          <div className="absolute inset-[6px] rounded-full bg-[#0b1020]/60 backdrop-blur" />
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <Button size="sm" onClick={() => setRunning((v) => !v)}>
          {running ? '暂停' : '开始'}
        </Button>
        <Button
          size="sm"
          variant="secondary"
          onClick={() => {
            setRunning(false)
            setSecondsLeft(defaultSeconds)
          }}
        >
          重置
        </Button>
      </div>
    </div>
  )
}

