import { AnimatePresence } from 'framer-motion'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Button, Card, Tag } from '../../../components/ui'
import { MeditationFlow } from './MeditationFlow'

const meditationSteps = [
  {
    text: '请慢慢放松你的呼吸',
    hint: 'Nova：不需要立刻安静下来，只要先把呼吸放慢一点点。',
    durationMs: 3500,
  },
  {
    text: '回想一下今天的一件小事',
    hint: 'Nova：哪怕很小，也值得被轻轻看见。',
    durationMs: 4200,
  },
  {
    text: '最近有什么事情让你感到有成就感？',
    hint: 'Nova：不用伟大，只要是真实属于你的那一刻。',
    durationMs: 4600,
  },
  {
    text: '给那个努力的自己一点认可',
    hint: 'Nova：你已经撑过了很多时刻，这一点很重要。',
    durationMs: 4300,
  },
  {
    text: '很好，现在慢慢回到当下',
    hint: 'Nova：把这份平静带回你的今天。',
    durationMs: 3600,
  },
] as const

export function MeditationPanel() {
  const [active, setActive] = useState(false)
  const [stepIndex, setStepIndex] = useState(0)
  const rafRef = useRef<number | null>(null)
  const stepStartRef = useRef<number | null>(null)

  const step = useMemo(() => meditationSteps[stepIndex], [stepIndex])

  useEffect(() => {
    if (!active) {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current)
        rafRef.current = null
      }
      stepStartRef.current = null
      return
    }

    const loop = (now: number) => {
      if (stepStartRef.current === null) {
        stepStartRef.current = now
      }
      const elapsed = now - stepStartRef.current
      if (elapsed >= step.durationMs) {
        setStepIndex((prev) => {
          if (prev >= meditationSteps.length - 1) {
            setActive(false)
            return prev
          }
          stepStartRef.current = now
          return prev + 1
        })
      }
      rafRef.current = requestAnimationFrame(loop)
    }

    rafRef.current = requestAnimationFrame(loop)
    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current)
      }
    }
  }, [active, step.durationMs])

  const start = () => {
    setStepIndex(0)
    stepStartRef.current = null
    setActive(true)
  }

  const skip = () => {
    setStepIndex((prev) => {
      const next = prev + 1
      if (next >= meditationSteps.length) {
        setActive(false)
        return prev
      }
      stepStartRef.current = null
      return next
    })
  }

  const restart = () => {
    setStepIndex(0)
    stepStartRef.current = null
    setActive(true)
  }

  const end = () => {
    setActive(false)
    stepStartRef.current = null
  }

  return (
    <div className="space-y-4">
      <Card className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-semibold text-[color:var(--text-primary)]">冥想引导</h3>
            <p className="eu-caption">柔和、沉浸、无需完美，只是陪你慢慢回到自己。</p>
          </div>
          <Tag>{active ? '引导中' : '待开始'}</Tag>
        </div>

        {!active ? (
          <div className="relative overflow-hidden rounded-[20px] border border-[var(--border-color)] bg-[var(--surface-overlay)] px-5 py-7">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,var(--glow-color),transparent_58%)] opacity-70" />
            <div className="relative z-10 mx-auto max-w-md space-y-4 text-center">
              <div className="mx-auto h-24 w-24 rounded-full border border-[var(--card-inner-border)] bg-[var(--surface-overlay)]" />
              <div className="space-y-2">
                <p className="text-xl font-semibold text-[color:var(--text-primary)]">给自己一小段安静的时间</p>
                <p className="eu-body">跟随短短几步引导，把注意力从紧绷中轻轻带回来。</p>
              </div>
              <Button onClick={start}>开始冥想</Button>
            </div>
          </div>
        ) : null}
      </Card>

      <AnimatePresence>
        {active ? (
          <MeditationFlow
            stepText={step.text}
            stepHint={step.hint}
            stepIndex={stepIndex}
            totalSteps={meditationSteps.length}
            onSkip={skip}
            onEnd={end}
            onRestart={restart}
          />
        ) : null}
      </AnimatePresence>
    </div>
  )
}

