import { motion } from 'framer-motion'
import { Button, Tag } from '../../../components/ui'
import type { HabitDefinition } from '../../../modules/habits/types'

interface HabitCardProps {
  habit: HabitDefinition
  completedToday: boolean
  streak: number
  onToggle: () => void
}

export function HabitCard({ habit, completedToday, streak, onToggle }: HabitCardProps) {
  return (
    <motion.article
      whileHover={{ y: -2 }}
      className="eu-glass relative overflow-hidden rounded-[18px] p-4"
    >
      <span className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${habit.toneClass} opacity-75`} />
      <div className="relative z-10 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-lg font-semibold text-[color:var(--text-primary)]">
              <span className="mr-2">{habit.icon}</span>
              {habit.name}
            </p>
            <p className="eu-caption">{habit.description}</p>
          </div>
          <Tag tone={completedToday ? 'success' : 'default'}>{completedToday ? '已完成' : '待打卡'}</Tag>
        </div>

        <div className="flex items-center justify-between">
          <p className="text-sm text-[color:var(--text-secondary)]">连续 {streak} 天</p>
          <Button size="sm" variant={completedToday ? 'secondary' : 'primary'} onClick={onToggle}>
            {completedToday ? '取消今日打卡' : '完成今日打卡'}
          </Button>
        </div>
      </div>
    </motion.article>
  )
}
