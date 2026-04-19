import type { PropsWithChildren } from 'react'
import { motion } from 'framer-motion'
import { InteractiveBackground } from './InteractiveBackground'
import { cn } from '../utils/cn'

interface AuthShellProps {
  overlayClassName?: string
  className?: string
}

export function AuthShell({ overlayClassName, className, children }: PropsWithChildren<AuthShellProps>) {
  return (
    <div className={cn('relative min-h-screen overflow-hidden', className)}>
      <InteractiveBackground className="absolute inset-0 h-full w-full" />
      <div
        className={cn(
          'absolute inset-0',
          'bg-[var(--bg-main-gradient)]',
          'opacity-95',
          overlayClassName,
        )}
      />

      <div className="relative mx-auto flex min-h-screen max-w-6xl items-center justify-center px-4 py-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, ease: 'easeOut' }}
          className="w-full max-w-md"
        >
          {children}
        </motion.div>
      </div>
    </div>
  )
}

