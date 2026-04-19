import type { EmotionEntry } from '../../modules/emotion/types'

export type TimeRangeFilter = '7d' | '30d' | 'all'
export type GroupMode = 'day' | 'week' | 'month'

export interface GroupedEntries {
  key: string
  label: string
  entries: EmotionEntry[]
}

function getWeekKey(date: Date) {
  const temp = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()))
  const dayNum = temp.getUTCDay() || 7
  temp.setUTCDate(temp.getUTCDate() + 4 - dayNum)
  const yearStart = new Date(Date.UTC(temp.getUTCFullYear(), 0, 1))
  const weekNo = Math.ceil(((temp.getTime() - yearStart.getTime()) / 86400000 + 1) / 7)
  return `${temp.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`
}

function getWeekLabel(weekKey: string) {
  const [year, week] = weekKey.split('-W')
  return `${year} 第 ${Number(week)} 周`
}

export function applyTimeRange(entries: EmotionEntry[], range: TimeRangeFilter) {
  if (range === 'all') {
    return entries
  }
  const now = Date.now()
  const days = range === '7d' ? 7 : 30
  const boundary = now - days * 24 * 60 * 60 * 1000
  return entries.filter((entry) => new Date(entry.createdAt).getTime() >= boundary)
}

export function groupEntries(entries: EmotionEntry[], mode: GroupMode): GroupedEntries[] {
  const map = new Map<string, EmotionEntry[]>()

  entries.forEach((entry) => {
    const date = new Date(entry.createdAt)
    let key = ''

    if (mode === 'day') {
      key = date.toISOString().slice(0, 10)
    } else if (mode === 'month') {
      key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
    } else {
      key = getWeekKey(date)
    }

    const existing = map.get(key) ?? []
    map.set(key, [...existing, entry])
  })

  return [...map.entries()]
    .sort((a, b) => b[0].localeCompare(a[0]))
    .map(([key, groupedEntries]) => {
      let label = key
      if (mode === 'day') {
        const date = new Date(`${key}T00:00:00`)
        label = date.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' })
      } else if (mode === 'month') {
        const [year, month] = key.split('-')
        label = `${year} 年 ${Number(month)} 月`
      } else {
        label = getWeekLabel(key)
      }
      return { key, label, entries: groupedEntries }
    })
}
