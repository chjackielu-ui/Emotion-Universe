import { motion } from 'framer-motion'
import { EMOTION_OPTIONS } from '../../../modules/emotion/constants'
import type { EmotionKind } from '../../../modules/emotion/types'

interface EmotionPickerProps {
  value: EmotionKind | null
  onChange: (emotion: EmotionKind) => void
}

export function EmotionPicker({ value, onChange }: EmotionPickerProps) {
  return (
    <div className="grid grid-cols-2 gap-2 md:grid-cols-3">
      {EMOTION_OPTIONS.map((item) => {
        const active = value === item.key
        return (
          <motion.button
            key={item.key}
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onChange(item.key)}
            className={`relative overflow-hidden rounded-[14px] border px-3 py-3 text-left transition ${
              active
                ? `${item.chipClass} bg-white/12 text-[color:var(--text-primary)] shadow-[0_12px_22px_rgba(79,70,229,0.25)]`
                : 'border-white/10 bg-white/[0.03] text-[color:var(--text-secondary)] hover:border-white/30 hover:text-[color:var(--text-primary)]'
            }`}
          >
            <span className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${item.auraClass} opacity-70`} />
            <span className="relative z-10 text-sm font-medium">{item.label}</span>
          </motion.button>
        )
      })}
    </div>
  )
}
