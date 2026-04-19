import type { TaskPriority } from './types'

export const PRIORITY_META: Record<TaskPriority, { label: string; toneClass: string }> = {
  low: { label: '低', toneClass: 'border-white/15 bg-white/5 text-[color:var(--text-secondary)]' },
  medium: { label: '中', toneClass: 'border-cyan-300/35 bg-cyan-500/10 text-cyan-100' },
  high: { label: '高', toneClass: 'border-rose-300/35 bg-rose-500/10 text-rose-100' },
}

