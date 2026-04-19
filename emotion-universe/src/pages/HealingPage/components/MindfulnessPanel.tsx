/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useMemo, useRef, useState } from 'react'
import { Card, Tag } from '../../../components/ui'
import { BreathingControlPanel, type BreathingConfig } from './BreathingControlPanel'
import { BreathingVisualizer } from './BreathingVisualizer'
import { MeditationPanel } from './MeditationPanel'

type TabKey = 'breathing' | 'meditation'
type BreathingPhase = 'inhale' | 'hold' | 'exhale'
type BreathingStatus = 'idle' | 'running' | 'paused' | 'finished'

const defaultConfig: BreathingConfig = {
  inhaleSeconds: 4,
  holdSeconds: 2,
  exhaleSeconds: 6,
  rounds: 5,
}

function buildSequence(config: BreathingConfig) {
  return [
    { phase: 'inhale' as const, durationMs: config.inhaleSeconds * 1000 },
    { phase: 'hold' as const, durationMs: config.holdSeconds * 1000 },
    { phase: 'exhale' as const, durationMs: config.exhaleSeconds * 1000 },
  ]
}

export function MindfulnessPanel() {
  const [tab, setTab] = useState<TabKey>('breathing')
  const [config, setConfig] = useState<BreathingConfig>(defaultConfig)
  const [status, setStatus] = useState<BreathingStatus>('idle')
  const [phase, setPhase] = useState<BreathingPhase>('inhale')
  const [phaseProgress, setPhaseProgress] = useState(0)
  const [secondsRemaining, setSecondsRemaining] = useState(config.inhaleSeconds)
  const [currentRound, setCurrentRound] = useState(1)
  const [phaseIndex, setPhaseIndex] = useState(0)
  const rafRef = useRef<number | null>(null)
  const pausedElapsedRef = useRef(0)
  const stepStartedAtRef = useRef<number | null>(null)

  const sequence = useMemo(() => buildSequence(config), [config])

  useEffect(() => {
    setSecondsRemaining(config.inhaleSeconds)
  }, [config.inhaleSeconds])

  useEffect(() => {
    if (status !== 'running') {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current)
        rafRef.current = null
      }
      return
    }

    const step = sequence[phaseIndex]
    setPhase(step.phase)

    const loop = (now: number) => {
      if (stepStartedAtRef.current === null) {
        stepStartedAtRef.current = now - pausedElapsedRef.current
      }

      const elapsed = now - stepStartedAtRef.current
      const progress = Math.min(1, elapsed / step.durationMs)
      setPhaseProgress(progress)
      setSecondsRemaining(Math.max(0, Math.ceil((step.durationMs - elapsed) / 1000)))

      if (progress >= 1) {
        pausedElapsedRef.current = 0
        stepStartedAtRef.current = now
        setPhaseIndex((prev) => {
          const nextPhase = prev + 1
          if (nextPhase < sequence.length) {
            return nextPhase
          }
          setCurrentRound((prevRound) => {
            if (prevRound >= config.rounds) {
              setStatus('finished')
              return prevRound
            }
            return prevRound + 1
          })
          return nextPhase < sequence.length ? nextPhase : 0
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
  }, [config.inhaleSeconds, config.rounds, phaseIndex, sequence, status])

  useEffect(() => {
    if (status === 'finished') {
      setPhaseProgress(1)
      setSecondsRemaining(0)
      setPhase('exhale')
    }
  }, [status])

  const resetToIdle = () => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
    pausedElapsedRef.current = 0
    stepStartedAtRef.current = null
    setStatus('idle')
    setPhase('inhale')
    setPhaseIndex(0)
    setCurrentRound(1)
    setPhaseProgress(0)
    setSecondsRemaining(config.inhaleSeconds)
  }

  const start = () => {
    pausedElapsedRef.current = 0
    stepStartedAtRef.current = null
    setPhase('inhale')
    setPhaseIndex(0)
    setCurrentRound(1)
    setPhaseProgress(0)
    setSecondsRemaining(config.inhaleSeconds)
    setStatus('running')
  }

  const pause = () => {
    if (status !== 'running') return
    const step = sequence[phaseIndex]
    pausedElapsedRef.current = step.durationMs * phaseProgress
    setStatus('paused')
  }

  const resume = () => {
    if (status !== 'paused') return
    stepStartedAtRef.current = null
    setStatus('running')
  }

  const finishEarly = () => {
    resetToIdle()
  }

  return (
    <Card className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-[color:var(--text-primary)]">正念训练面板</h3>
          <p className="eu-caption">呼吸训练更偏工具感，冥想引导更偏沉浸体验。</p>
        </div>
        <Tag>{tab === 'breathing' ? 'Breathing' : 'Meditation'}</Tag>
      </div>

      <div className="flex flex-wrap gap-2">
        {([
          { key: 'breathing' as const, label: '呼吸训练' },
          { key: 'meditation' as const, label: '冥想引导' },
        ]).map((item) => {
          const active = tab === item.key
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setTab(item.key)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                active
                  ? 'border-[var(--border-color)] bg-[var(--surface-overlay)] text-[color:var(--text-primary)] shadow-[0_0_18px_var(--glow-color)]'
                  : 'border-[var(--border-color)] bg-[var(--bg-elevated)] text-[color:var(--text-secondary)] hover:scale-[1.02]'
              }`}
            >
              {item.label}
            </button>
          )
        })}
      </div>

      {tab === 'breathing' ? (
        <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
          <BreathingVisualizer
            phase={phase}
            phaseProgress={phaseProgress}
            secondsRemaining={secondsRemaining}
            currentRound={currentRound}
            totalRounds={config.rounds}
            status={status}
          />
          <BreathingControlPanel
            status={status}
            config={config}
            onChange={(next) => {
              setConfig(next)
              if (status === 'idle' || status === 'finished') {
                setSecondsRemaining(next.inhaleSeconds)
              }
            }}
            onStart={start}
            onPause={pause}
            onResume={resume}
            onEnd={finishEarly}
          />
        </div>
      ) : (
        <MeditationPanel />
      )}
    </Card>
  )
}

