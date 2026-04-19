import { motion } from 'framer-motion'
import { Card, Tag } from '../../../components/ui'
import type { Achievement } from '../growthUtils'

interface AchievementWallProps {
  achievements: Achievement[]
}

export function AchievementWall({ achievements }: AchievementWallProps) {
  return (
    <Card className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold text-[color:var(--text-primary)]">成就徽章墙</h3>
        <Tag>{achievements.filter((a) => a.unlocked).length} 已解锁</Tag>
      </div>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {achievements.map((badge, idx) => (
          <motion.div
            key={badge.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.03 }}
            className={`eu-glass rounded-[16px] p-4 ${badge.unlocked ? '' : 'opacity-55'}`}
          >
            <div className="mb-1 flex items-center justify-between">
              <p className="text-sm font-semibold text-[color:var(--text-primary)]">{badge.title}</p>
              <span className="text-xs text-[color:var(--text-muted)]">{badge.unlocked ? '已解锁' : '未解锁'}</span>
            </div>
            <p className="eu-caption">{badge.description}</p>
          </motion.div>
        ))}
      </div>
    </Card>
  )
}

