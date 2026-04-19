import type { PropsWithChildren } from 'react'
import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'
import { useAppStore } from '../../store'

interface PageShellProps {
  className?: string
}

export function PageShell({ className, children }: PropsWithChildren<PageShellProps>) {
  const reducedMotion = useAppStore((s) => s.settings.reducedMotion)
  const theme = useAppStore((s) => s.settings.theme)
  const duration = reducedMotion ? 0.01 : theme === 'aurora' ? 0.36 : 0.28
  const startY = theme === 'aurora' ? 5 : 8
  return (
    <motion.section
      initial={{ opacity: 0, y: startY }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration, ease: 'easeOut' }}
      className={cn('space-y-5', className)}
    >
      {children}
    </motion.section>
  )
}
