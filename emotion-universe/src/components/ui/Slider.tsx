import type { InputHTMLAttributes } from 'react'
import { cn } from '../../utils/cn'

interface SliderProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string
}

export function Slider({ label, className, min = 0, max = 100, ...props }: SliderProps) {
  return (
    <label className="block space-y-2">
      {label ? <span className="eu-body font-medium text-[color:var(--text-primary)]">{label}</span> : null}
      <input
        type="range"
        min={min}
        max={max}
        className={cn(
          'h-2 w-full cursor-pointer appearance-none rounded-full bg-[var(--input-bg)] accent-[var(--secondary)]',
          className,
        )}
        {...props}
      />
    </label>
  )
}
