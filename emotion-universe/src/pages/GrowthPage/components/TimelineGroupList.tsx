import { motion } from 'framer-motion'
import { EMOTION_OPTIONS, EVENT_CATEGORIES } from '../../../modules/emotion/constants'
import type { EmotionEntry } from '../../../modules/emotion/types'
import type { GroupedEntries } from '../timelineUtils'

interface TimelineGroupListProps {
  groups: GroupedEntries[]
  onSelect: (entry: EmotionEntry) => void
}

function formatTime(dateString: string) {
  return new Date(dateString).toLocaleString('zh-CN', {
    month: 'numeric',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function TimelineGroupList({ groups, onSelect }: TimelineGroupListProps) {
  return (
    <div className="space-y-6">
      {groups.map((group, groupIndex) => (
        <section key={group.key} className="relative pl-6">
          <div className="absolute bottom-0 left-2 top-0 w-px bg-gradient-to-b from-indigo-300/55 via-cyan-300/30 to-transparent" />
          <div className="relative mb-3">
            <span className="absolute -left-[21px] top-1.5 h-3 w-3 rounded-full bg-indigo-300 shadow-[0_0_16px_rgba(129,140,248,0.85)]" />
            <h3 className="text-lg font-semibold text-[color:var(--text-primary)]">{group.label}</h3>
            <p className="eu-caption">{group.entries.length} 条记录</p>
          </div>
          <div className="space-y-2">
            {group.entries.map((entry, entryIndex) => {
              const emotion = EMOTION_OPTIONS.find((item) => item.key === entry.emotion)
              const category = EVENT_CATEGORIES.find((item) => item.key === entry.category)
              return (
                <motion.button
                  key={entry.id}
                  type="button"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: groupIndex * 0.04 + entryIndex * 0.02 }}
                  whileHover={{ y: -2 }}
                  onClick={() => onSelect(entry)}
                  className="eu-glass w-full rounded-[14px] p-4 text-left"
                >
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-medium text-[color:var(--text-secondary)]">
                      {emotion?.label ?? '未知情绪'} · {category?.label ?? '未分类'}
                    </p>
                    <p className="eu-caption">{formatTime(entry.createdAt)}</p>
                  </div>
                  <p className="mb-2 text-sm text-[color:var(--text-secondary)]">{entry.summary}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {entry.tags.slice(0, 4).map((tag) => (
                      <span
                        key={`${entry.id}-${tag}`}
                        className="rounded-full border border-white/20 px-2 py-0.5 text-[11px] text-[color:var(--text-secondary)]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </motion.button>
              )
            })}
          </div>
        </section>
      ))}
    </div>
  )
}
