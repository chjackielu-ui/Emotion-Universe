import type { InputHTMLAttributes } from 'react'
import { cn } from '../../utils/cn'

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  hint?: string
}

export function Input({ label, hint, className, id, ...props }: InputProps) {
  return (
    <label className="block space-y-2">
      {label ? <span className="eu-body font-medium text-[color:var(--text-primary)]">{label}</span> : null}
      <input
        id={id}
        data-cursor="input"
        className={cn(
          'w-full rounded-[12px] border border-[var(--input-border)] bg-[var(--input-bg)] px-3 py-2 text-sm text-[color:var(--text-primary)]',
          'placeholder:text-[color:var(--text-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--glow-color)]',
          className,
        )}
        {...props}
      />
      {hint ? <span className="eu-caption block">{hint}</span> : null}
    </label>
  )
}
