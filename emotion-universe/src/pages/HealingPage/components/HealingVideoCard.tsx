import { motion } from 'framer-motion'
import { Card, Tag } from '../../../components/ui'

interface HealingVideoCardProps {
  title: string
  recommendedText: string
  tags: string[]
  onPlay: () => void
}

export function HealingVideoCard({ title, recommendedText, tags, onPlay }: HealingVideoCardProps) {
  return (
    <motion.div
      role="button"
      tabIndex={0}
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      className="relative cursor-pointer"
      onClick={onPlay}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onPlay()
      }}
    >
      <Card
        className="group relative overflow-hidden p-5"
      >
        {/* 模拟封面 */}
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(145deg,rgba(92,224,210,0.18)_0%,rgba(138,154,255,0.14)_40%,rgba(248,171,229,0.12)_100%)]" />
        <div className="pointer-events-none absolute inset-0 opacity-70 bg-[radial-gradient(circle_at_30%_20%,rgba(92,224,210,0.28),transparent_35%),radial-gradient(circle_at_85%_15%,rgba(138,154,255,0.22),transparent_45%),radial-gradient(circle_at_55%_90%,rgba(248,171,229,0.14),transparent_55%)]" />

        <div className="relative z-10 flex flex-col gap-4">
          <div className="space-y-2">
            <p className="text-sm font-medium text-[color:var(--text-primary)]">{recommendedText}</p>
            <h3 className="text-base font-semibold text-[color:var(--text-primary)]">{title}</h3>
            <div className="flex flex-wrap gap-2">
              {tags.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
          </div>

          <div className="relative mt-2 flex items-center justify-center">
            <motion.button
              type="button"
              aria-label="播放心理疗愈视频"
              onClick={(e) => {
                e.stopPropagation()
                onPlay()
              }}
              whileHover={{ scale: 1.12, boxShadow: '0 0 52px var(--glow-color)' }}
              className="relative flex h-16 w-16 items-center justify-center rounded-full border border-[var(--border-color)] bg-[var(--surface-overlay)] backdrop-blur focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--glow-color)]"
              style={{ boxShadow: '0 0 34px var(--glow-color)' }}
              animate={{ scale: [1, 1.06, 1] }}
              transition={{ duration: 2.6, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
            >
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full"
                style={{ background: 'var(--hover-glow-gradient)' }}
                animate={{ opacity: [0.35, 0.72, 0.35], scale: [0.98, 1.06, 0.98] }}
                transition={{ duration: 2.6, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
              />
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M8 6.4V13.6C8 14.3 8.7 14.7 9.3 14.3L15.2 10.7C15.8 10.3 15.8 9.7 15.2 9.3L9.3 5.7C8.7 5.3 8 5.7 8 6.4Z" fill="currentColor" />
              </svg>
            </motion.button>
          </div>
        </div>
      </Card>
    </motion.div>
  )
}

