import { ROUTES, type RoutePath } from '../../constants/routes'
import { EMOTION_OPTIONS } from '../../modules/emotion/constants'
import type { EmotionEntry } from '../../modules/emotion/types'
import { getTodayCompletion, getWeeklyCompletionRate } from '../../modules/habits/utils'
import type { HabitRecordMap } from '../../modules/habits/types'
import type { TaskItem } from '../../modules/tasks/types'
import { getDateKey } from '../../utils/dateKey'

export interface HomeStatusMetric {
  key: string
  label: string
  value: string
  hint: string
}

export interface HomeFeatureEntry {
  id: string
  title: string
  description: string
  route: RoutePath
  glowClass: string
}

function getMainEmotion(entries: EmotionEntry[]) {
  const counts = new Map<string, number>()
  entries.forEach((entry) => {
    counts.set(entry.emotion, (counts.get(entry.emotion) ?? 0) + 1)
  })
  const top = [...counts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0]
  return EMOTION_OPTIONS.find((item) => item.key === top)?.label ?? '暂无'
}

function toValidTimestamp(value: string) {
  const ts = new Date(value).getTime()
  return Number.isFinite(ts) ? ts : null
}

function getIntensityTrend(entries: EmotionEntry[]) {
  const now = Date.now()
  const dayMs = 24 * 60 * 60 * 1000
  const recent = entries.filter((entry) => {
    const ts = toValidTimestamp(entry.createdAt)
    if (ts === null) return false
    return now - ts <= 7 * dayMs
  })
  const previous = entries.filter((entry) => {
    const ts = toValidTimestamp(entry.createdAt)
    if (ts === null) return false
    const age = now - ts
    return age > 7 * dayMs && age <= 14 * dayMs
  })
  const recentAvg = recent.length ? recent.reduce((sum, item) => sum + item.intensity, 0) / recent.length : 0
  const prevAvg = previous.length ? previous.reduce((sum, item) => sum + item.intensity, 0) / previous.length : 0

  if (!recent.length || !previous.length || prevAvg === 0) {
    return { value: '0%', hint: '历史数据不足，趋势待生成' }
  }

  const delta = Math.round(((recentAvg - prevAvg) / prevAvg) * 100)
  const signed = `${delta > 0 ? '+' : ''}${delta}%`
  const direction = delta > 0 ? '上升' : delta < 0 ? '下降' : '持平'
  return { value: signed, hint: `近 7 日平均强度较前 7 日${direction}` }
}

function getCompletionStreak(entries: EmotionEntry[]) {
  if (entries.length === 0) {
    return 0
  }
  const uniqueDays = new Set(
    entries
      .map((entry) => {
        const ts = toValidTimestamp(entry.createdAt)
        if (ts === null) return null
        return getDateKey(new Date(ts))
      })
      .filter((day): day is string => Boolean(day)),
  )
  let streak = 0
  const cursor = new Date()
  while (true) {
    const key = getDateKey(cursor)
    if (uniqueDays.has(key)) {
      streak += 1
      cursor.setDate(cursor.getDate() - 1)
    } else {
      break
    }
  }
  return streak
}

export function createHomeStatusMetrics(params: {
  entries: EmotionEntry[]
  habitsRecords: HabitRecordMap
  todayTasks: TaskItem[]
  todayKey: string
}) {
  const { entries, habitsRecords, todayTasks, todayKey } = params
  const recentEntries = entries.filter((entry) => {
    const ts = toValidTimestamp(entry.createdAt)
    if (ts === null) return false
    return Date.now() - ts <= 7 * 24 * 60 * 60 * 1000
  })
  const weeklyCoverage = Math.min(100, Math.round((recentEntries.length / 7) * 100))
  const trend = getIntensityTrend(entries)
  const streak = getCompletionStreak(entries)
  const todayHabits = getTodayCompletion(habitsRecords, todayKey)
  const weeklyHabitRate = getWeeklyCompletionRate(habitsRecords)
  const doneTasks = todayTasks.filter((task) => task.completed).length

  return [
    {
      key: 'mood',
      label: '今日情绪摘要',
      value: getMainEmotion(entries),
      hint: entries[0] ? `最近一次强度 ${entries[0].intensity} / 100` : '今天还没有记录情绪',
    },
    {
      key: 'entries',
      label: '最近记录数',
      value: `${recentEntries.length} 条`,
      hint: `近 7 日记录完整度 ${weeklyCoverage}%`,
    },
    {
      key: 'trend',
      label: '本周趋势',
      value: trend.value,
      hint: trend.hint,
    },
    {
      key: 'streak',
      label: '连续成长天数',
      value: `${streak} 天`,
      hint: `今日任务 ${doneTasks}/${todayTasks.length} · 习惯 ${todayHabits.completed}/${todayHabits.total}（周完成率 ${weeklyHabitRate}%）`,
    },
  ] satisfies HomeStatusMetric[]
}

export const homeFeatureEntries: HomeFeatureEntry[] = [
  {
    id: 'emotion',
    title: '情绪记录',
    description: '快速记录情绪、触发事件与当下体感。',
    route: ROUTES.emotionLog,
    glowClass: 'from-indigo-400/35 to-violet-500/20',
  },
  {
    id: 'analytics',
    title: '分析报告',
    description: '查看趋势曲线与情绪因素分布。',
    route: ROUTES.analytics,
    glowClass: 'from-cyan-400/35 to-blue-500/20',
  },
  {
    id: 'habits',
    title: '习惯打卡',
    description: '把情绪改善转化为可执行微习惯。',
    route: ROUTES.habits,
    glowClass: 'from-emerald-400/35 to-teal-500/20',
  },
  {
    id: 'tasks',
    title: '任务陪伴',
    description: '每日任务卡帮助你稳步恢复节律。',
    route: ROUTES.tasks,
    glowClass: 'from-amber-400/35 to-orange-500/20',
  },
  {
    id: 'healing',
    title: '治愈互动',
    description: '进入沉浸式互动空间，获得即时安抚。',
    route: ROUTES.healing,
    glowClass: 'from-rose-400/35 to-pink-500/20',
  },
  {
    id: 'growth',
    title: '成长档案',
    description: '回顾里程碑与阶段成长记录。',
    route: ROUTES.growth,
    glowClass: 'from-purple-400/35 to-indigo-500/20',
  },
]
