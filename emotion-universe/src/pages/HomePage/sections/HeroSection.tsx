import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Button, Tag } from '../../../components/ui'
import { ROUTES } from '../../../constants/routes'

export function HeroSection() {
  const navigate = useNavigate()

  return (
    <section className="eu-glass relative overflow-hidden rounded-[24px] p-6 md:p-8">
      <div className="pointer-events-none absolute -right-12 -top-16 h-44 w-44 rounded-full bg-indigo-500/20 blur-[80px]" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-52 w-52 rounded-full bg-cyan-400/15 blur-[90px]" />

      <div className="relative z-10 max-w-3xl space-y-5">
        <Tag>Emotion Universe</Tag>
        <motion.h2
          className="text-4xl font-semibold leading-tight text-[color:var(--text-primary)] md:text-5xl"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          把情绪变成可被看见的宇宙，
          <br />
          让成长拥有温柔坐标。
        </motion.h2>
        <p className="max-w-2xl eu-body">
          面向大学生的情绪记录、分析、陪伴与成长平台。用沉浸式宇宙视觉承载日常情绪波动，让每一次记录都成为看得见的进步轨迹。
        </p>
        <div className="flex flex-wrap gap-3">
          <Button onClick={() => navigate(ROUTES.emotionLog)}>进入情绪记录</Button>
          <Button variant="secondary" onClick={() => navigate(ROUTES.analytics)}>
            查看分析报告
          </Button>
        </div>
      </div>
    </section>
  )
}
