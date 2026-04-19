import { useEffect, useMemo } from 'react'
import { PageShell } from '../../components/ui'
import { CompanionAvatar } from '../../modules/companion'
import { getDateKey } from '../../utils/dateKey'
import { useEmotionStore, useHabitsStore, useTasksStore } from '../../store'
import { createHomeStatusMetrics } from './homeData'
import {
  CompanionPreviewSection,
  CosmicVisualSection,
  FeatureEntrancesSection,
  HeroSection,
  StatusOverviewSection,
} from './sections'

export function HomePage() {
  const todayKey = getDateKey()
  const entries = useEmotionStore((s) => s.entries)
  const loadEmotions = useEmotionStore((s) => s.loadFromServer)
  const habitsRecords = useHabitsStore((s) => s.records)
  const loadHabits = useHabitsStore((s) => s.loadFromServer)
  const tasksByDate = useTasksStore((s) => s.tasksByDate)
  const loadTasksForDate = useTasksStore((s) => s.loadForDate)

  useEffect(() => {
    void loadEmotions()
    void loadHabits()
    void loadTasksForDate(todayKey)
  }, [loadEmotions, loadHabits, loadTasksForDate, todayKey])

  const statusMetrics = useMemo(
    () => {
      const todayTasks = tasksByDate[todayKey] ?? []
      try {
        return createHomeStatusMetrics({
          entries,
          habitsRecords,
          todayTasks,
          todayKey,
        })
      } catch {
        return [
          { key: 'mood', label: '今日情绪摘要', value: '暂无', hint: '数据加载中或暂不可用' },
          { key: 'entries', label: '最近记录数', value: '0 条', hint: '近 7 日记录完整度 0%' },
          { key: 'trend', label: '本周趋势', value: '0%', hint: '历史数据不足，趋势待生成' },
          { key: 'streak', label: '连续成长天数', value: '0 天', hint: '任务与习惯数据加载中' },
        ]
      }
    },
    [entries, habitsRecords, tasksByDate, todayKey],
  )

  return (
    <PageShell>
      <HeroSection />
      <div className="eu-glass flex items-center justify-between rounded-[18px] px-4 py-3">
        <div>
          <p className="text-sm font-medium text-[color:var(--text-secondary)]">Nova 已上线</p>
          <p className="eu-caption">你的宇宙陪伴精灵会在关键页面给出温柔提示。</p>
        </div>
        <CompanionAvatar mode="embedded" page="home" status="default" className="mr-20" />
      </div>
      <CosmicVisualSection />
      <StatusOverviewSection metrics={statusMetrics} />
      <FeatureEntrancesSection />
      <CompanionPreviewSection />
    </PageShell>
  )
}
