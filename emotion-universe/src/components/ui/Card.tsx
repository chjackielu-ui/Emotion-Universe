import type { PropsWithChildren } from 'react'
import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

interface CardProps {
  title?: string
  className?: string
}

export function Card({ title, children, className = '' }: PropsWithChildren<CardProps>) {
  return (
    <motion.section
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      data-cursor="card"
      className={cn(
        'eu-glass eu-hover-glow rounded-[20px] p-5',
        'before:pointer-events-none before:absolute before:inset-0 before:rounded-[20px] before:border before:border-[var(--card-inner-border)] before:content-[""]',
        'after:pointer-events-none after:absolute after:inset-0 after:rounded-[20px] after:content-[""]',
        'after:bg-[var(--card-glow)] after:opacity-80',
        'relative overflow-hidden',
        className,
      )}
    >
      {title ? <h2 className="mb-3 text-lg font-semibold text-[color:var(--text-primary)]">{title}</h2> : null}
      {children}
    </motion.section>
  )
}
