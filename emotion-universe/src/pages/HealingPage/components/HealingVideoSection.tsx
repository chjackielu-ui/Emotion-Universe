import { useEffect, useMemo, useState } from 'react'
import { useEmotionStore } from '../../../store'
import type { EmotionKind } from '../../../modules/emotion/types'
import { HealingVideoCard } from './HealingVideoCard'
import { HealingVideoModal } from './HealingVideoModal'

const VIDEO_BVID = 'BV19g4y1c7RC'
const VIDEO_TITLE = '与生活的阴霾说再见 | 成为更优秀的自己 心理短片'
const VIDEO_TAGS = ['心理', '治愈', '成长']

type VideoItem = {
  title: string
  bvid: string
  tags: string[]
}

function pickCurrentEmotion(draftEmotion: EmotionKind | null, entriesEmotion: EmotionKind | undefined) {
  return draftEmotion ?? entriesEmotion ?? null
}

export function HealingVideoSection() {
  const { draft, entries, loadFromServer } = useEmotionStore()

  useEffect(() => {
    void loadFromServer()
  }, [loadFromServer])

  const videos = useMemo<VideoItem[]>(
    () => [
      {
        title: VIDEO_TITLE,
        bvid: VIDEO_BVID,
        tags: VIDEO_TAGS,
      },
    ],
    [],
  )

  const currentEmotion = pickCurrentEmotion(draft.emotion, entries[0]?.emotion)
  const isComfortMode = ['anxious', 'sad', 'tired'].includes(currentEmotion ?? '')
  const recommendedText = isComfortMode ? '👉 Nova 推荐给你的疗愈内容' : '👉 今日推荐心理短片'

  const [open, setOpen] = useState(false)
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(videos[0] ?? null)

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-base font-semibold text-[color:var(--text-primary)]">心理疗愈视频</h3>
        <p className="eu-caption">单视频演示版（结构支持未来扩展）</p>
      </div>

      {videos.map((video) => (
        <HealingVideoCard
          key={video.bvid}
          title={video.title}
          recommendedText={recommendedText}
          tags={video.tags}
          onPlay={() => {
            setActiveVideo(video)
            setOpen(true)
          }}
        />
      ))}

      {activeVideo ? <HealingVideoModal open={open} onClose={() => setOpen(false)} bvid={activeVideo.bvid} /> : null}
    </div>
  )
}

