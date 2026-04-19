import { useEffect, useMemo, useState } from 'react'
import { PageTitle } from '../../components/common'
import { Card, EmptyState, PageShell, Toast, type ToastItem } from '../../components/ui'
import { HABIT_DEFINITIONS } from '../../modules/habits/constants'
import { getDateKey, getHabitStreak, getMilestones, getMostStableHabit, getTodayCompletion, getWeeklyCompletionRate } from '../../modules/habits/utils'
import { useHabitsStore } from '../../store'
import { HabitCard, WeeklyHeatmap } from './components'

export function HabitsPage() {
  const records = useHabitsStore((state) => state.records)
  const toggleTodayHabit = useHabitsStore((state) => state.toggleTodayHabit)
  const loadFromServer = useHabitsStore((state) => state.loadFromServer)
  const [toasts, setToasts] = useState<ToastItem[]>([])
  const todayKey = getDateKey()

  useEffect(() => {
    void loadFromServer()
  }, [loadFromServer])

  const summary = useMemo(() => {
    const today = getTodayCompletion(records, todayKey)
    const weeklyRate = getWeeklyCompletionRate(records)
    const mostStable = getMostStableHabit(records)
    const milestones = getMilestones(records, todayKey)
    return { today, weeklyRate, mostStable, milestones }
  }, [records, todayKey])

  const hasAnyRecord = useMemo(
    () => Object.values(records).some((habitMap) => Object.values(habitMap ?? {}).some(Boolean)),
    [records],
  )

  const pushToast = (message: string) => {
    const id = crypto.randomUUID()
    setToasts((current) => [...current, { id, message, tone: 'success' }])
    window.setTimeout(() => {
      setToasts((current) => current.filter((item) => item.id !== id))
    }, 2200)
  }

  const handleToggle = async (
    habitId: (typeof HABIT_DEFINITIONS)[number]['id'],
    habitName: string,
    completedToday: boolean,
  ) => {
    await toggleTodayHabit(habitId)
    pushToast(completedToday ? `已撤销「${habitName}」今日打卡` : `完成「${habitName}」今日打卡`)
  }

  return (
    <PageShell>
      <PageTitle title="习惯打卡" description="把情绪调节落到每天可执行的行动里，积累稳定感。" />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Card>
          <p className="eu-caption">今日完成</p>
          <p className="mt-1 text-2xl font-semibold text-[color:var(--text-primary)]">
            {summary.today.completed} / {summary.today.total}
          </p>
        </Card>
        <Card>
          <p className="eu-caption">本周完成率</p>
          <p className="mt-1 text-2xl font-semibold text-[color:var(--text-primary)]">{summary.weeklyRate}%</p>
        </Card>
        <Card>
          <p className="eu-caption">最稳定习惯</p>
          <p className="mt-1 text-lg font-semibold text-[color:var(--text-primary)]">{summary.mostStable.habit.name}</p>
          <p className="eu-caption">连续 {summary.mostStable.streak} 天</p>
        </Card>
        <Card>
          <p className="eu-caption">今日成长反馈</p>
          <p className="mt-1 text-sm text-[color:var(--text-secondary)]">
            {summary.today.completed === summary.today.total ? '你今天完成了全部习惯，状态非常稳。' : '继续完成剩余习惯，让今天更完整。'}
          </p>
        </Card>
      </div>

      {summary.milestones.length > 0 ? (
        <Card title="里程碑提示" className="space-y-2">
          {summary.milestones.map((milestone) => (
            <p key={milestone} className="eu-body">
              {milestone}
            </p>
          ))}
        </Card>
      ) : null}

      <Card title="今日习惯舱" className="space-y-3">
        <div className="grid gap-3 lg:grid-cols-2">
          {HABIT_DEFINITIONS.map((habit) => {
            const completedToday = Boolean(records[habit.id]?.[todayKey])
            const streak = getHabitStreak(habit.id, records, todayKey)
            return (
              <HabitCard
                key={habit.id}
                habit={habit}
                completedToday={completedToday}
                streak={streak}
                onToggle={() => handleToggle(habit.id, habit.name, completedToday)}
              />
            )
          })}
        </div>
      </Card>

      <Card title="最近 7 天连续视图">
        {!hasAnyRecord ? (
          <EmptyState title="从今天开始第一天" description="点亮任意习惯，宇宙会记录你连续成长的轨迹。" />
        ) : (
          <WeeklyHeatmap records={records} />
        )}
      </Card>
      <Toast items={toasts} />
    </PageShell>
  )
}
