import { motion } from 'framer-motion'

interface LoadingProps {
  label?: string
}

export function Loading({ label = '加载中...' }: LoadingProps) {
  return (
    <div className="flex items-center gap-3">
      <motion.span
        className="h-2.5 w-2.5 rounded-full bg-indigo-300"
        animate={{ opacity: [0.3, 1, 0.3], y: [0, -2, 0] }}
        transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1 }}
      />
      <span className="eu-caption">{label}</span>
    </div>
  )
}
