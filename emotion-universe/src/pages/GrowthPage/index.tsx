import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PageTitle } from '../../components/common'
import { Button, Card, EmptyState, Modal, PageShell, Tag } from '../../components/ui'
import { ROUTES } from '../../constants/routes'
import { EMOTION_OPTIONS, EVENT_CATEGORIES } from '../../modules/emotion/constants'
import type { EmotionEntry, EmotionKind, EventCategory } from '../../modules/emotion/types'
import { useEmotionStore, useHabitsStore, useTasksStore } from '../../store'
import { AchievementWall, GrowthDashboard, TimelineFilters, TimelineGroupList } from './components'
import { buildAchievements, buildGrowthPersona, buildWeeklyCard, countHabitCompletions, countTaskCompletions, getEmotionRecordStreak } from './growthUtils'
import { applyTimeRange, groupEntries, type GroupMode, type TimeRangeFilter } from './timelineUtils'

export function GrowthPage() {
  const navigate = useNavigate()
  const entries = useEmotionStore((state) => state.entries)
  const habitsRecords = useHabitsStore((s) => s.records)
  const tasksByDate = useTasksStore((s) => s.tasksByDate)

  const [tab, setTab] = useState<'growth' | 'timeline'>('growth')
  const [emotionFilter, setEmotionFilter] = useState<EmotionKind | 'all'>('all')
  const [categoryFilter, setCategoryFilter] = useState<EventCategory | 'all'>('all')
  const [timeRange, setTimeRange] = useState<TimeRangeFilter>('30d')
  const [groupMode, setGroupMode] = useState<GroupMode>('day')
  const [selectedEntry, setSelectedEntry] = useState<EmotionEntry | null>(null)

  const sortedEntries = useMemo(
    () => [...entries].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
    [entries],
  )

  const filteredEntries = useMemo(() => {
    let next = applyTimeRange(sortedEntries, timeRange)
    if (emotionFilter !== 'all') {
      next = next.filter((entry) => entry.emotion === emotionFilter)
    }
    if (categoryFilter !== 'all') {
      next = next.filter((entry) => entry.category === categoryFilter)
    }
    return next
  }, [sortedEntries, timeRange, emotionFilter, categoryFilter])

  const grouped = useMemo(() => groupEntries(filteredEntries, groupMode), [filteredEntries, groupMode])

  const emotionCount = entries.length
  const emotionStreak = useMemo(() => getEmotionRecordStreak(entries), [entries])
  const habitCompletions = useMemo(() => countHabitCompletions(habitsRecords), [habitsRecords])
  const taskCompletions = useMemo(() => countTaskCompletions(tasksByDate), [tasksByDate])
  const persona = useMemo(() => buildGrowthPersona(entries), [entries])
  const weeklyCard = useMemo(() => buildWeeklyCard(entries), [entries])
  const achievements = useMemo(
    () => buildAchievements({ emotionCount, emotionStreak, habitCompletions, taskCompletions }),
    [emotionCount, emotionStreak, habitCompletions, taskCompletions],
  )

  return (
    <PageShell>
      <PageTitle title="成长" description="把记录、行动与坚持汇聚成可被看见的进步。" />

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setTab('growth')}
          className={`rounded-full border px-3 py-1 text-xs transition ${
            tab === 'growth'
              ? 'border-indigo-300/60 bg-indigo-500/25 text-[color:var(--text-primary)]'
              : 'border-white/15 text-[color:var(--text-secondary)] hover:border-white/30'
          }`}
        >
          成长概览
        </button>
        <button
          type="button"
          onClick={() => setTab('timeline')}
          className={`rounded-full border px-3 py-1 text-xs transition ${
            tab === 'timeline'
              ? 'border-indigo-300/60 bg-indigo-500/25 text-[color:var(--text-primary)]'
              : 'border-white/15 text-[color:var(--text-secondary)] hover:border-white/30'
          }`}
        >
          情绪轨迹回顾
        </button>
      </div>

      {tab === 'growth' ? (
        <>
          <GrowthDashboard
            emotionStreak={emotionStreak}
            emotionCount={emotionCount}
            habitCompletions={habitCompletions}
            taskCompletions={taskCompletions}
            persona={persona}
            weeklyCard={weeklyCard}
            achievements={achievements}
          />
          <AchievementWall achievements={achievements} />
        </>
      ) : (
        <>
          <Card className="space-y-2">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-[color:var(--text-primary)]">情绪轨迹回顾</h2>
              <Tag>{filteredEntries.length} 条匹配记录</Tag>
            </div>
            <p className="eu-caption">按时间浏览你的情绪记录，查看变化轨迹与触发线索。</p>
          </Card>

          <div className="grid gap-4 lg:grid-cols-[320px_1fr]">
            <TimelineFilters
              emotion={emotionFilter}
              category={categoryFilter}
              timeRange={timeRange}
              groupMode={groupMode}
              onEmotionChange={setEmotionFilter}
              onCategoryChange={setCategoryFilter}
              onTimeRangeChange={setTimeRange}
              onGroupModeChange={setGroupMode}
            />

            <Card className="space-y-4">
              {entries.length === 0 ? (
                <EmptyState
                  title="你的情绪宇宙还没有轨迹"
                  description="写下第一条记录后，这里会展示完整时间流与回顾入口。"
                />
              ) : filteredEntries.length === 0 ? (
                <div className="eu-glass rounded-[16px] p-5">
                  <p className="eu-body">当前筛选条件下暂无记录，试试放宽时间范围或切换情绪类别。</p>
                </div>
              ) : (
                <TimelineGroupList groups={grouped} onSelect={setSelectedEntry} />
              )}
            </Card>
          </div>
        </>
      )}

      {entries.length === 0 ? (
        <Card className="flex flex-wrap items-center justify-between gap-3">
          <p className="eu-body">从情绪记录页开始，创建你的第一颗情绪星体。</p>
          <Button onClick={() => navigate(ROUTES.emotionLog)}>前往情绪记录</Button>
        </Card>
      ) : null}

      <Modal open={Boolean(selectedEntry)} title="记录详情" onClose={() => setSelectedEntry(null)}>
        {selectedEntry ? (
          <div className="space-y-3">
            <p className="eu-caption">{new Date(selectedEntry.createdAt).toLocaleString('zh-CN')}</p>
            <p className="text-sm text-[color:var(--text-secondary)]">
              情绪：{EMOTION_OPTIONS.find((item) => item.key === selectedEntry.emotion)?.label} · 强度：
              {selectedEntry.intensity}
            </p>
            <p className="text-sm text-[color:var(--text-secondary)]">
              类别：{EVENT_CATEGORIES.find((item) => item.key === selectedEntry.category)?.label}
            </p>
            <div>
              <p className="mb-1 text-xs text-[color:var(--text-muted)]">摘要</p>
              <p className="eu-body">{selectedEntry.summary}</p>
            </div>
            <div>
              <p className="mb-1 text-xs text-[color:var(--text-muted)]">详细记录</p>
              <p className="eu-body">{selectedEntry.note}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {selectedEntry.tags.map((tag) => (
                <Tag key={tag}>#{tag}</Tag>
              ))}
            </div>
          </div>
        ) : null}
      </Modal>
    </PageShell>
  )
}
