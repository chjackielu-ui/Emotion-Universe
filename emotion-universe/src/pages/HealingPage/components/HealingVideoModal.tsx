import type { PropsWithChildren } from 'react'
import { Modal } from '../../../components/ui'
import { motion } from 'framer-motion'

interface HealingVideoModalProps extends PropsWithChildren {
  open: boolean
  onClose: () => void
  bvid: string
}

export function HealingVideoModal({ open, onClose, bvid }: HealingVideoModalProps) {
  const src = `https://player.bilibili.com/player.html?bvid=${encodeURIComponent(bvid)}&page=1`

  return (
    <Modal open={open} title="心理疗愈视频" onClose={onClose}>
      <motion.div
        initial={{ opacity: 0, scale: 0.985 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="relative"
      >
        {/* 16:9 container */}
        <div className="relative w-full overflow-hidden rounded-[16px] border border-[var(--border-color)] bg-[var(--bg-elevated)]">
          <div className="w-full" style={{ aspectRatio: '16 / 9' }}>
            {open ? (
              <iframe
                key={bvid}
                className="absolute inset-0 h-full w-full border-0"
                src={src}
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
              />
            ) : null}
          </div>
        </div>
      </motion.div>
    </Modal>
  )
}

