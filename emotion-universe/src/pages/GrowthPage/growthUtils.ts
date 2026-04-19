import type { HabitRecordMap } from '../../modules/habits/types'
import { HABIT_DEFINITIONS } from '../../modules/habits/constants'
import type { EmotionEntry, EmotionKind } from '../../modules/emotion/types'
import type { TasksByDate } from '../../modules/tasks/types'
import { getDateKey } from '../../utils/dateKey'

export function countHabitCompletions(records: HabitRecordMap) {
  return HABIT_DEFINITIONS.reduce((sum, habit) => {
    const map = records[habit.id] ?? {}
    return sum + Object.values(map).filter(Boolean).length
  }, 0)
}

export function countTaskCompletions(tasksByDate: TasksByDate) {
  return Object.values(tasksByDate).reduce((sum, list) => sum + list.filter((t) => t.completed).length, 0)
}

export function getEmotionRecordStreak(entries: EmotionEntry[]) {
  if (entries.length === 0) return 0
  const daysWithEntry = new Set(entries.map((e) => e.createdAt.slice(0, 10)))
  let streak = 0
  const cursor = new Date()
  while (true) {
    const key = getDateKey(cursor)
    if (daysWithEntry.has(key)) {
      streak += 1
      cursor.setDate(cursor.getDate() - 1)
    } else {
      break
    }
  }
  return streak
}

const emotionValence: Record<EmotionKind, number> = {
  happy: 1,
  calm: 0.6,
  anxious: -0.65,
  sad: -1,
  angry: -0.9,
  tired: -0.4,
}

export function buildGrowthPersona(entries: EmotionEntry[]) {
  if (entries.length < 3) {
    return {
      title: '正在建立节奏',
      description: '你已经开始记录与回顾，这就是成长的起点。继续保持 3-5 次记录，很快会看到趋势。',
    }
  }

  const recent = entries.slice(0, 10)
  const score = recent.reduce((acc, e) => acc + e.intensity * emotionValence[e.emotion], 0) / recent.length

  if (score >= 30) {
    return { title: '行动力提升型', description: '最近的情绪更偏向积极与推进，适合把目标拆成小步持续前进。' }
  }
  if (score <= -30) {
    return { title: '恢复与照顾型', description: '最近更需要休息与减压。先把睡眠、饮水与轻运动稳定下来。' }
  }
  return { title: '平稳恢复型', description: '你正在形成更稳定的节奏。继续记录与微小行动，会让波动更可控。' }
}

export interface Achievement {
  id: string
  title: string
  description: string
  unlocked: boolean
}

export function buildAchievements(params: {
  emotionCount: number
  emotionStreak: number
  habitCompletions: number
  taskCompletions: number
}) {
  const { emotionCount, emotionStreak, habitCompletions, taskCompletions } = params
  const achievements: Achievement[] = [
    {
      id: 'firstEntry',
      title: '第一颗情绪星体',
      description: '完成第一条情绪记录。',
      unlocked: emotionCount >= 1,
    },
    {
      id: 'streak3',
      title: '连续 3 天记录',
      description: '连续记录 3 天，开始形成稳定节奏。',
      unlocked: emotionStreak >= 3,
    },
    {
      id: 'streak7',
      title: '连续 7 天记录',
      description: '连续记录 7 天，解锁更强的自我觉察。',
      unlocked: emotionStreak >= 7,
    },
    {
      id: 'habits10',
      title: '习惯点亮 ×10',
      description: '累计完成 10 次习惯打卡。',
      unlocked: habitCompletions >= 10,
    },
    {
      id: 'tasks10',
      title: '任务推进 ×10',
      description: '累计完成 10 次任务。',
      unlocked: taskCompletions >= 10,
    },
  ]
  return achievements
}

export function buildWeeklyCard(entries: EmotionEntry[]) {
  if (entries.length === 0) {
    return {
      title: '本周成长卡片',
      highlights: ['从第一条记录开始，你的宇宙就有了坐标。'],
      suggestion: '先记录 3 次情绪，再来查看你的变化轨迹。',
    }
  }
  const recent7 = entries.slice(0, 7)
  const topTags = new Map<string, number>()
  recent7.forEach((e) => e.tags.forEach((t) => topTags.set(t, (topTags.get(t) ?? 0) + 1)))
  const keyword = [...topTags.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? '节奏'
  return {
    title: '本周成长卡片',
    highlights: [`关键词：${keyword}`, `记录次数：${recent7.length}`],
    suggestion: '选择一个低门槛习惯 + 一个 25 分钟任务，帮助情绪更稳定。',
  }
}

