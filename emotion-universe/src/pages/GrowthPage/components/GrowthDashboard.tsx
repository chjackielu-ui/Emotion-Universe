import { Card, Tag } from '../../../components/ui'
import type { Achievement } from '../growthUtils'

interface GrowthDashboardProps {
  emotionStreak: number
  emotionCount: number
  habitCompletions: number
  taskCompletions: number
  persona: { title: string; description: string }
  weeklyCard: { title: string; highlights: string[]; suggestion: string }
  achievements: Achievement[]
}

export function GrowthDashboard({
  emotionStreak,
  emotionCount,
  habitCompletions,
  taskCompletions,
  persona,
  weeklyCard,
  achievements,
}: GrowthDashboardProps) {
  const unlocked = achievements.filter((a) => a.unlocked).length

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Card>
          <p className="eu-caption">连续记录天数</p>
          <p className="mt-1 text-2xl font-semibold text-[color:var(--text-primary)]">{emotionStreak} 天</p>
        </Card>
        <Card>
          <p className="eu-caption">累计情绪记录</p>
          <p className="mt-1 text-2xl font-semibold text-[color:var(--text-primary)]">{emotionCount} 条</p>
        </Card>
        <Card>
          <p className="eu-caption">累计习惯完成</p>
          <p className="mt-1 text-2xl font-semibold text-[color:var(--text-primary)]">{habitCompletions} 次</p>
        </Card>
        <Card>
          <p className="eu-caption">累计任务完成</p>
          <p className="mt-1 text-2xl font-semibold text-[color:var(--text-primary)]">{taskCompletions} 次</p>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
        <Card className="space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-[color:var(--text-primary)]">情绪画像</h3>
            <Tag>{persona.title}</Tag>
          </div>
          <p className="eu-body">{persona.description}</p>
        </Card>

        <Card className="space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-[color:var(--text-primary)]">{weeklyCard.title}</h3>
            <Tag>{unlocked} / {achievements.length} 徽章</Tag>
          </div>
          <div className="space-y-1">
            {weeklyCard.highlights.map((line) => (
              <p key={line} className="eu-body">
                {line}
              </p>
            ))}
          </div>
          <p className="eu-caption">{weeklyCard.suggestion}</p>
        </Card>
      </div>
    </div>
  )
}

