import { HABIT_DEFINITIONS } from './constants'
import type { HabitId, HabitRecordMap } from './types'
import { getDateKey, getRecentDateKeys } from '../../utils/dateKey'

export { getDateKey, getRecentDateKeys }

export function getHabitStreak(habitId: HabitId, records: HabitRecordMap, todayKey = getDateKey()) {
  const habitRecords = records[habitId] ?? {}
  let streak = 0
  const cursor = new Date(`${todayKey}T00:00:00`)

  while (true) {
    const key = getDateKey(cursor)
    if (habitRecords[key]) {
      streak += 1
      cursor.setDate(cursor.getDate() - 1)
    } else {
      break
    }
  }
  return streak
}

export function getTodayCompletion(records: HabitRecordMap, todayKey = getDateKey()) {
  const completed = HABIT_DEFINITIONS.filter((habit) => records[habit.id]?.[todayKey]).length
  return { completed, total: HABIT_DEFINITIONS.length }
}

export function getWeeklyCompletionRate(records: HabitRecordMap) {
  const days = getRecentDateKeys(7)
  const totalSlots = HABIT_DEFINITIONS.length * days.length
  const completed = HABIT_DEFINITIONS.reduce((sum, habit) => {
    const habitRecords = records[habit.id] ?? {}
    return sum + days.filter((day) => habitRecords[day]).length
  }, 0)
  return totalSlots === 0 ? 0 : Math.round((completed / totalSlots) * 100)
}

export function getMostStableHabit(records: HabitRecordMap) {
  const scored = HABIT_DEFINITIONS.map((habit) => ({
    habit,
    streak: getHabitStreak(habit.id, records),
  })).sort((a, b) => b.streak - a.streak)
  return scored[0]
}

export function getMilestones(records: HabitRecordMap, todayKey = getDateKey()) {
  const milestones: string[] = []
  const todayCompleted = HABIT_DEFINITIONS.filter((habit) => records[habit.id]?.[todayKey]).length
  if (todayCompleted === HABIT_DEFINITIONS.length) {
    milestones.push('今日全习惯完成，解锁「宇宙自律」徽章')
  }
  HABIT_DEFINITIONS.forEach((habit) => {
    const streak = getHabitStreak(habit.id, records, todayKey)
    if (streak === 3) {
      milestones.push(`${habit.name} 连续 3 天，保持节奏感`)
    }
    if (streak === 7) {
      milestones.push(`${habit.name} 连续 7 天，解锁稳定里程碑`)
    }
  })
  return milestones
}
