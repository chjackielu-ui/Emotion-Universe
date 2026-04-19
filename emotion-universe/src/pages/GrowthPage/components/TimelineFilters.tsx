import { EMOTION_OPTIONS, EVENT_CATEGORIES } from '../../../modules/emotion/constants'
import type { EmotionKind, EventCategory } from '../../../modules/emotion/types'
import type { GroupMode, TimeRangeFilter } from '../timelineUtils'

interface TimelineFiltersProps {
  emotion: EmotionKind | 'all'
  category: EventCategory | 'all'
  timeRange: TimeRangeFilter
  groupMode: GroupMode
  onEmotionChange: (value: EmotionKind | 'all') => void
  onCategoryChange: (value: EventCategory | 'all') => void
  onTimeRangeChange: (value: TimeRangeFilter) => void
  onGroupModeChange: (value: GroupMode) => void
}

const timeOptions: Array<{ label: string; value: TimeRangeFilter }> = [
  { label: '最近 7 天', value: '7d' },
  { label: '最近 30 天', value: '30d' },
  { label: '全部', value: 'all' },
]

const groupOptions: Array<{ label: string; value: GroupMode }> = [
  { label: '按天', value: 'day' },
  { label: '按周', value: 'week' },
  { label: '按月', value: 'month' },
]

export function TimelineFilters({
  emotion,
  category,
  timeRange,
  groupMode,
  onEmotionChange,
  onCategoryChange,
  onTimeRangeChange,
  onGroupModeChange,
}: TimelineFiltersProps) {
  return (
    <section className="eu-glass space-y-4 rounded-[18px] p-4">
      <div>
        <p className="mb-2 text-sm font-medium text-[color:var(--text-secondary)]">时间范围</p>
        <div className="flex flex-wrap gap-2">
          {timeOptions.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => onTimeRangeChange(item.value)}
              className={`rounded-full border px-3 py-1 text-xs transition ${
                timeRange === item.value
                  ? 'border-indigo-300/60 bg-indigo-500/25 text-[color:var(--text-primary)]'
                  : 'border-white/15 text-[color:var(--text-secondary)] hover:border-white/30'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-2 text-sm font-medium text-[color:var(--text-secondary)]">分组方式</p>
        <div className="flex flex-wrap gap-2">
          {groupOptions.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => onGroupModeChange(item.value)}
              className={`rounded-full border px-3 py-1 text-xs transition ${
                groupMode === item.value
                  ? 'border-indigo-300/60 bg-indigo-500/25 text-[color:var(--text-primary)]'
                  : 'border-white/15 text-[color:var(--text-secondary)] hover:border-white/30'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-2 text-sm font-medium text-[color:var(--text-secondary)]">情绪筛选</p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onEmotionChange('all')}
            className={`rounded-full border px-3 py-1 text-xs transition ${
              emotion === 'all'
                ? 'border-indigo-300/60 bg-indigo-500/25 text-[color:var(--text-primary)]'
                : 'border-white/15 text-[color:var(--text-secondary)] hover:border-white/30'
            }`}
          >
            全部情绪
          </button>
          {EMOTION_OPTIONS.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => onEmotionChange(item.key)}
              className={`rounded-full border px-3 py-1 text-xs transition ${
                emotion === item.key
                  ? 'border-indigo-300/60 bg-indigo-500/25 text-[color:var(--text-primary)]'
                  : 'border-white/15 text-[color:var(--text-secondary)] hover:border-white/30'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-2 text-sm font-medium text-[color:var(--text-secondary)]">事件类别</p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onCategoryChange('all')}
            className={`rounded-full border px-3 py-1 text-xs transition ${
              category === 'all'
                ? 'border-indigo-300/60 bg-indigo-500/25 text-[color:var(--text-primary)]'
                : 'border-white/15 text-[color:var(--text-secondary)] hover:border-white/30'
            }`}
          >
            全部类别
          </button>
          {EVENT_CATEGORIES.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => onCategoryChange(item.key)}
              className={`rounded-full border px-3 py-1 text-xs transition ${
                category === item.key
                  ? 'border-indigo-300/60 bg-indigo-500/25 text-[color:var(--text-primary)]'
                  : 'border-white/15 text-[color:var(--text-secondary)] hover:border-white/30'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
