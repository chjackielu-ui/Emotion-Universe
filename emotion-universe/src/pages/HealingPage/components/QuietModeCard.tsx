import { Button, Card, Tag } from '../../../components/ui'
import { useAppStore } from '../../../store'

export function QuietModeCard() {
  const settings = useAppStore((s) => s.settings)
  const toggleReducedMotion = useAppStore((s) => s.toggleReducedMotion)
  const toggleBackgroundEffects = useAppStore((s) => s.toggleBackgroundEffects)

  return (
    <Card className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold text-[color:var(--text-primary)]">安静模式</h3>
        <Tag>{settings.reducedMotion && !settings.backgroundEffects ? '已开启' : '可用'}</Tag>
      </div>
      <p className="eu-body">降低动效与背景效果，让页面更柔和，适合放松或睡前。</p>
      <div className="flex flex-wrap gap-2">
        <Button size="sm" variant="secondary" onClick={toggleReducedMotion}>
          {settings.reducedMotion ? '恢复动效' : '减少动效'}
        </Button>
        <Button size="sm" variant="secondary" onClick={toggleBackgroundEffects}>
          {settings.backgroundEffects ? '关闭背景' : '开启背景'}
        </Button>
      </div>
    </Card>
  )
}

