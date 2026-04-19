import { motion } from 'framer-motion'
import { EMOTION_OPTIONS, EVENT_CATEGORIES } from '../../../modules/emotion/constants'
import type { EmotionEntry } from '../../../modules/emotion/types'

interface HistoryListProps {
  entries: EmotionEntry[]
  onSelect: (entry: EmotionEntry) => void
}

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleString('zh-CN', {
    month: 'numeric',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function HistoryList({ entries, onSelect }: HistoryListProps) {
  if (entries.length === 0) {
    return (
      <div className="eu-glass rounded-[16px] p-4">
        <p className="eu-body">还没有记录，写下第一条情绪日志吧。</p>
      </div>
    )
  }

  return (
    <div className="space-y-2">
      {entries.map((entry, index) => {
        const emotion = EMOTION_OPTIONS.find((option) => option.key === entry.emotion)
        const category = EVENT_CATEGORIES.find((item) => item.key === entry.category)

        return (
          <motion.button
            type="button"
            key={entry.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.03 }}
            whileHover={{ y: -1 }}
            className="eu-glass w-full rounded-[16px] p-4 text-left"
            onClick={() => onSelect(entry)}
          >
            <div className="mb-1 flex items-center justify-between gap-3">
              <p className="text-sm font-medium text-[color:var(--text-secondary)]">
                {emotion?.label ?? '未知情绪'} · {category?.label ?? '未分类'}
              </p>
              <p className="eu-caption">{formatDate(entry.createdAt)}</p>
            </div>
            <p className="text-sm text-[color:var(--text-secondary)]">{entry.summary}</p>
          </motion.button>
        )
      })}
    </div>
  )
}
