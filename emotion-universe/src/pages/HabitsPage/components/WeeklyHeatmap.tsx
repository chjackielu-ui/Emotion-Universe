import { HABIT_DEFINITIONS } from '../../../modules/habits/constants'
import { getRecentDateKeys } from '../../../modules/habits/utils'
import type { HabitRecordMap } from '../../../modules/habits/types'

interface WeeklyHeatmapProps {
  records: HabitRecordMap
}

function formatLabel(dateKey: string) {
  const date = new Date(`${dateKey}T00:00:00`)
  return `${date.getMonth() + 1}/${date.getDate()}`
}

export function WeeklyHeatmap({ records }: WeeklyHeatmapProps) {
  const days = getRecentDateKeys(7).reverse()

  return (
    <section className="space-y-3">
      <div className="grid grid-cols-[120px_repeat(7,minmax(0,1fr))] gap-2">
        <div />
        {days.map((day) => (
          <p key={day} className="eu-caption text-center">
            {formatLabel(day)}
          </p>
        ))}
      </div>
      <div className="space-y-2">
        {HABIT_DEFINITIONS.map((habit) => (
          <div key={habit.id} className="grid grid-cols-[120px_repeat(7,minmax(0,1fr))] items-center gap-2">
            <p className="text-sm text-[color:var(--text-secondary)]">{habit.name}</p>
            {days.map((day) => {
              const completed = Boolean(records[habit.id]?.[day])
              return (
                <span
                  key={`${habit.id}-${day}`}
                  className={`h-8 rounded-[10px] border ${
                    completed
                      ? 'border-emerald-300/55 bg-emerald-400/30 shadow-[0_0_16px_rgba(16,185,129,0.4)]'
                      : 'border-white/15 bg-white/[0.03]'
                  }`}
                />
              )
            })}
          </div>
        ))}
      </div>
    </section>
  )
}
