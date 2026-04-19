import { motion } from 'framer-motion'
import { Card } from '../../../components/ui'
import type { HomeStatusMetric } from '../homeData'

interface StatusOverviewSectionProps {
  metrics: HomeStatusMetric[]
}

export function StatusOverviewSection({ metrics }: StatusOverviewSectionProps) {
  return (
    <section className="space-y-3">
      <header className="flex items-end justify-between">
        <h3 className="text-2xl font-semibold">今日状态概览</h3>
        <p className="eu-caption">基于你的真实记录自动更新</p>
      </header>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map((item, index) => (
          <motion.div
            key={item.key}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: 0.05 * index }}
          >
            <Card className="h-full space-y-2">
              <p className="eu-caption">{item.label}</p>
              <p className="text-2xl font-semibold text-[color:var(--text-primary)]">{item.value}</p>
              <p className="eu-body">{item.hint}</p>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
