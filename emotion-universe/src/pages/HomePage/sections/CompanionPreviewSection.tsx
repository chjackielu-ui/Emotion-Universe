import { motion } from 'framer-motion'
import { Button, Card, Tag } from '../../../components/ui'

export function CompanionPreviewSection() {
  return (
    <Card className="relative overflow-hidden">
      <div className="pointer-events-none absolute -right-10 top-0 h-32 w-32 rounded-full bg-pink-400/20 blur-[80px]" />
      <div className="grid gap-5 md:grid-cols-[120px_1fr] md:items-center">
        <motion.div
          className="mx-auto flex h-[110px] w-[110px] items-center justify-center rounded-full border border-white/20 bg-white/10"
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4.8, repeat: Number.POSITIVE_INFINITY }}
        >
          <span className="text-4xl">✦</span>
        </motion.div>
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <h3 className="text-xl font-semibold">虚拟陪伴角色预留区</h3>
            <Tag tone="warning">Coming Soon</Tag>
          </div>
          <p className="eu-body">
            后续将接入角色立绘、关系值、情绪反馈对话与陪伴任务系统。当前区块已经预留了视觉位置和数据展示容器。
          </p>
          <div className="flex flex-wrap gap-2">
            <Button size="sm" variant="secondary">
              预览角色档案
            </Button>
            <Button size="sm" variant="ghost">
              查看互动计划
            </Button>
          </div>
        </div>
      </div>
    </Card>
  )
}
