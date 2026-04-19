import { Button, Slider, Tag } from '../../../components/ui'

type BreathingStatus = 'idle' | 'running' | 'paused' | 'finished'

export interface BreathingConfig {
  inhaleSeconds: number
  holdSeconds: number
  exhaleSeconds: number
  rounds: number
}

interface BreathingControlPanelProps {
  status: BreathingStatus
  config: BreathingConfig
  onChange: (next: BreathingConfig) => void
  onStart: () => void
  onPause: () => void
  onResume: () => void
  onEnd: () => void
}

export function BreathingControlPanel({
  status,
  config,
  onChange,
  onStart,
  onPause,
  onResume,
  onEnd,
}: BreathingControlPanelProps) {
  const update = <K extends keyof BreathingConfig>(key: K, value: number) => {
    onChange({ ...config, [key]: value })
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-[color:var(--text-primary)]">训练参数</p>
          <p className="eu-caption">Nova：我们一起慢慢呼吸。</p>
        </div>
        <Tag>{status === 'finished' ? '训练完成' : '可调节'}</Tag>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-1">
          <Slider
            label={`吸气时长 ${config.inhaleSeconds}s`}
            min={2}
            max={8}
            step={1}
            value={config.inhaleSeconds}
            onChange={(e) => update('inhaleSeconds', Number(e.target.value))}
            disabled={status === 'running' || status === 'paused'}
          />
          <p className="eu-caption">建议保持平稳而不费力的吸入节奏。</p>
        </div>
        <div className="space-y-1">
          <Slider
            label={`停顿时长 ${config.holdSeconds}s`}
            min={0}
            max={6}
            step={1}
            value={config.holdSeconds}
            onChange={(e) => update('holdSeconds', Number(e.target.value))}
            disabled={status === 'running' || status === 'paused'}
          />
          <p className="eu-caption">短暂停顿有助于稳定专注，不必强撑。</p>
        </div>
        <div className="space-y-1">
          <Slider
            label={`呼气时长 ${config.exhaleSeconds}s`}
            min={3}
            max={10}
            step={1}
            value={config.exhaleSeconds}
            onChange={(e) => update('exhaleSeconds', Number(e.target.value))}
            disabled={status === 'running' || status === 'paused'}
          />
          <p className="eu-caption">呼气略长，通常更容易帮助身体放松。</p>
        </div>
        <div className="space-y-1">
          <Slider
            label={`轮次数 ${config.rounds} 轮`}
            min={1}
            max={12}
            step={1}
            value={config.rounds}
            onChange={(e) => update('rounds', Number(e.target.value))}
            disabled={status === 'running' || status === 'paused'}
          />
          <p className="eu-caption">一次训练不求长，只要能稳定完成即可。</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {(status === 'idle' || status === 'finished') && <Button onClick={onStart}>开始 Start</Button>}
        {status === 'running' && (
          <>
            <Button variant="secondary" onClick={onPause}>
              暂停 Pause
            </Button>
            <Button variant="ghost" onClick={onEnd}>
              结束 End
            </Button>
          </>
        )}
        {status === 'paused' && (
          <>
            <Button onClick={onResume}>继续 Resume</Button>
            <Button variant="ghost" onClick={onEnd}>
              结束 End
            </Button>
          </>
        )}
      </div>
    </div>
  )
}

