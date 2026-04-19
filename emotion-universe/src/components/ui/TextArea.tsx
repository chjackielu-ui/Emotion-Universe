import type { TextareaHTMLAttributes } from 'react'
import { cn } from '../../utils/cn'

export interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  hint?: string
}

export function TextArea({ label, hint, className, id, ...props }: TextAreaProps) {
  return (
    <label className="block space-y-2">
      {label ? <span className="eu-body font-medium text-[color:var(--text-primary)]">{label}</span> : null}
      <textarea
        id={id}
        data-cursor="input"
        className={cn(
          'min-h-24 w-full resize-y rounded-[12px] border border-[var(--input-border)] bg-[var(--input-bg)] px-3 py-2 text-sm text-[color:var(--text-primary)]',
          'placeholder:text-[color:var(--text-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--glow-color)]',
          className,
        )}
        {...props}
      />
      {hint ? <span className="eu-caption block">{hint}</span> : null}
    </label>
  )
}
