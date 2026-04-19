import { motion } from 'framer-motion'

const orbits = [120, 170, 220]

export function CosmicVisualSection() {
  return (
    <section className="eu-glass relative overflow-hidden rounded-[24px] p-6 md:p-8">
      <header className="mb-6">
        <h3 className="text-2xl font-semibold">情绪宇宙可视舞台</h3>
        <p className="mt-2 eu-body">星球代表情绪簇，轨道记录波动路径，光斑映射你的能量状态。</p>
      </header>

      <div className="relative mx-auto aspect-[16/8] max-w-4xl overflow-hidden rounded-[20px] border border-white/10 bg-[#080d1f]/80">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,rgba(125,145,255,0.24),transparent_32%),radial-gradient(circle_at_80%_75%,rgba(92,224,210,0.18),transparent_34%),radial-gradient(circle_at_55%_50%,rgba(180,110,255,0.14),transparent_44%)]" />

        <div className="absolute inset-0">
          {orbits.map((size, idx) => (
            <motion.div
              key={size}
              className="absolute left-1/2 top-1/2 rounded-full border border-white/10"
              style={{
                width: size,
                height: size,
                marginLeft: -size / 2,
                marginTop: -size / 2,
              }}
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 18 + idx * 7, repeat: Number.POSITIVE_INFINITY, ease: 'linear' }}
            >
              <motion.span
                className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-indigo-300 shadow-[0_0_16px_rgba(129,140,248,0.95)]"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2.4, repeat: Number.POSITIVE_INFINITY }}
              />
            </motion.div>
          ))}
        </div>

        <motion.div
          className="absolute left-[20%] top-[38%] h-14 w-14 rounded-full bg-cyan-300/30 shadow-[0_0_35px_rgba(56,189,248,0.7)]"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY }}
        />
        <motion.div
          className="absolute right-[20%] top-[45%] h-16 w-16 rounded-full bg-violet-300/35 shadow-[0_0_40px_rgba(167,139,250,0.75)]"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 7, repeat: Number.POSITIVE_INFINITY }}
        />

        <div className="absolute left-4 top-4 rounded-xl border border-white/10 bg-black/25 px-3 py-2 backdrop-blur">
          <p className="text-xs text-slate-200">主情绪轨道：Calm Focus</p>
        </div>
        <div className="absolute bottom-4 right-4 rounded-xl border border-white/10 bg-black/25 px-3 py-2 backdrop-blur">
          <p className="text-xs text-slate-200">当前情绪能量：67 / 100</p>
        </div>
      </div>
    </section>
  )
}
