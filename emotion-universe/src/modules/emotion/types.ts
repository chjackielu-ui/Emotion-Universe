export type EmotionKind = 'happy' | 'calm' | 'anxious' | 'sad' | 'angry' | 'tired'

export type EventCategory = 'study' | 'social' | 'life' | 'routine' | 'family' | 'other'

export interface EmotionEntry {
  id: string
  createdAt: string
  emotion: EmotionKind
  intensity: number
  category: EventCategory
  note: string
  tags: string[]
  summary: string
}

export interface EmotionDraft {
  emotion: EmotionKind | null
  intensity: number
  category: EventCategory | null
  note: string
  tags: string[]
}
