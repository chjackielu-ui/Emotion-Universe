import type { PropsWithChildren } from 'react'
import { motion, type HTMLMotionProps } from 'framer-motion'
import { cn } from '../../utils/cn'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'
type ButtonSize = 'sm' | 'md' | 'lg'

interface UIButtonProps extends HTMLMotionProps<'button'> {
  variant?: ButtonVariant
  size?: ButtonSize
}

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  ...props
}: PropsWithChildren<UIButtonProps>) {
  const base = cn(
    'inline-flex items-center justify-center gap-2 border font-medium transition duration-200',
    'focus-visible:outline-none',
    'disabled:cursor-not-allowed disabled:opacity-40',
  )
  const sizeClass = {
    sm: 'rounded-[10px] px-3 py-1.5 text-xs',
    md: 'rounded-[12px] px-4 py-2 text-sm',
    lg: 'rounded-[14px] px-5 py-2.5 text-base',
  }[size]
  const variantClass = {
    primary:
      'eu-hover-glow border-transparent text-[var(--button-primary-text)] shadow-[var(--btn-primary-shadow)] bg-[var(--button-primary-bg)] hover:brightness-105',
    secondary:
      'border-[var(--border-color)] bg-[var(--button-secondary-bg)] text-[var(--button-secondary-text)] hover:brightness-[1.03]',
    ghost: 'border-transparent bg-transparent text-[color:var(--text-secondary)] hover:bg-[var(--surface-overlay)]',
  }[variant]

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      whileHover={{ y: -1 }}
      data-cursor="button"
      className={cn(base, sizeClass, variantClass, className)}
      {...props}
    >
      {children}
    </motion.button>
  )
}
