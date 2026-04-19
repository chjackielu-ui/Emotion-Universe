import type { HTMLAttributes, PropsWithChildren } from 'react'
import { cn } from '../../utils/cn'

interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: 'default' | 'success' | 'warning' | 'danger'
}

export function Tag({
  tone = 'default',
  children,
  className,
  ...props
}: PropsWithChildren<TagProps>) {
  const toneClass = {
    default: 'border-[var(--tag-default-border)] bg-[var(--tag-default-bg)] text-[var(--tag-default-text)]',
    success: 'border-[var(--tag-success-border)] bg-[var(--tag-success-bg)] text-[var(--tag-success-text)]',
    warning: 'border-[var(--tag-warning-border)] bg-[var(--tag-warning-bg)] text-[var(--tag-warning-text)]',
    danger: 'border-[var(--tag-danger-border)] bg-[var(--tag-danger-bg)] text-[var(--tag-danger-text)]',
  }[tone]
  return (
    <span
      className={cn('inline-flex rounded-full border px-2.5 py-1 text-xs font-medium', toneClass, className)}
      {...props}
    >
      {children}
    </span>
  )
}
