import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { homeFeatureEntries } from '../homeData'

export function FeatureEntrancesSection() {
  return (
    <section className="space-y-3">
      <header>
        <h3 className="text-2xl font-semibold">核心功能入口</h3>
        <p className="mt-1 eu-body">从任一模块进入，你都可以回到同一条“记录 - 洞察 - 陪伴 - 成长”路径。</p>
      </header>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {homeFeatureEntries.map((entry, index) => (
          <motion.div
            key={entry.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.03 * index }}
            whileHover={{ y: -3 }}
          >
            <Link
              to={entry.route}
              className="eu-glass group relative block min-h-36 overflow-hidden rounded-[18px] p-4"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${entry.glowClass} opacity-0 transition group-hover:opacity-100`} />
              <div className="relative z-10 space-y-2">
                <h4 className="text-lg font-semibold text-[color:var(--text-primary)]">{entry.title}</h4>
                <p className="eu-body">{entry.description}</p>
                <p className="pt-2 text-sm text-[color:var(--text-secondary)]">进入模块 →</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
