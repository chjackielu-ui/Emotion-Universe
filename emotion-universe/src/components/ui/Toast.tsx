import { AnimatePresence, motion } from 'framer-motion'

export type ToastTone = 'info' | 'success' | 'warning' | 'danger'

export interface ToastItem {
  id: string
  message: string
  tone?: ToastTone
}

interface ToastProps {
  items: ToastItem[]
}

const toneClasses: Record<ToastTone, string> = {
  info: 'border-indigo-300/50 bg-indigo-500/15 text-indigo-100',
  success: 'border-emerald-300/50 bg-emerald-500/15 text-emerald-100',
  warning: 'border-amber-300/50 bg-amber-500/15 text-amber-100',
  danger: 'border-rose-300/50 bg-rose-500/15 text-rose-100',
}

export function Toast({ items }: ToastProps) {
  return (
    <div className="pointer-events-none fixed right-4 top-4 z-[60] flex w-[320px] flex-col gap-2">
      <AnimatePresence>
        {items.map((item) => {
          const tone = item.tone ?? 'info'
          return (
            <motion.div
              key={item.id}
              className={`rounded-xl border px-3 py-2 text-sm shadow-lg backdrop-blur ${toneClasses[tone]}`}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
            >
              {item.message}
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}
