import { PageTitle } from '../../components/common'
import { Card, PageShell } from '../../components/ui'
import { CompanionAvatar } from '../../modules/companion'
import { HealingVideoSection, MindfulnessPanel, QuietModeCard, QuoteCard, StressReliefOrbs } from './components'

export function HealingPage() {
  return (
    <PageShell>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <PageTitle title="治愈互动" description="在这里让呼吸、身体与注意力慢慢回到你自己身上。" />
        <CompanionAvatar mode="embedded" page="generic" status="calm" className="mr-20" />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <MindfulnessPanel />
        <div className="space-y-4">
          <QuietModeCard />
          <QuoteCard />
          <HealingVideoSection />
        </div>
      </div>

      <StressReliefOrbs />
      <Card className="space-y-2">
        <h3 className="text-base font-semibold text-[color:var(--text-primary)]">温柔提示</h3>
        <p className="eu-body">如果你正在经历很难的时刻，请优先照顾睡眠与饮水，让身体先稳住。</p>
      </Card>
    </PageShell>
  )
}
