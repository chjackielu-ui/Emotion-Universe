import { motion } from 'framer-motion'
import { useMemo, useState } from 'react'

interface Orb {
  id: string
  x: number
  y: number
  size: number
}

function randomOrb(): Orb {
  return {
    id: crypto.randomUUID(),
    x: Math.random() * 80 + 10,
    y: Math.random() * 60 + 20,
    size: Math.random() * 22 + 16,
  }
}

export function StressReliefOrbs() {
  const [orbs, setOrbs] = useState<Orb[]>(() => Array.from({ length: 10 }).map(randomOrb))
  const hint = useMemo(() => '轻触光点，像把压力轻轻放走。', [])

  return (
    <div className="eu-glass relative overflow-hidden rounded-[22px] p-5">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-base font-semibold text-[color:var(--text-primary)]">解压互动</h3>
        <p className="eu-caption">{hint}</p>
      </div>
      <div className="relative h-44 overflow-hidden rounded-[18px] border border-white/10 bg-white/[0.03]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,rgba(125,145,255,0.22),transparent_38%),radial-gradient(circle_at_80%_75%,rgba(92,224,210,0.16),transparent_40%)]" />
        {orbs.map((orb) => (
          <motion.button
            type="button"
            key={orb.id}
            className="absolute rounded-full border border-white/20 bg-white/10 backdrop-blur"
            style={{
              left: `${orb.x}%`,
              top: `${orb.y}%`,
              width: orb.size,
              height: orb.size,
            }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            animate={{ y: [0, -6, 0], opacity: [0.75, 1, 0.75] }}
            transition={{ duration: 4.2, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
            onClick={() => setOrbs((current) => current.filter((x) => x.id !== orb.id))}
            aria-label="释放一个光点"
          />
        ))}

        {orbs.length === 0 ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-sm text-[color:var(--text-secondary)]"
            >
              很好。你把这片空间变安静了。
            </motion.p>
          </div>
        ) : null}
      </div>
    </div>
  )
}

