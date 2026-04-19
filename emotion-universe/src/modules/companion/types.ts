import type { EmotionKind } from '../emotion/types'

export type CompanionStatus =
  | 'default'
  | 'happy'
  | 'calm'
  | 'anxious'
  | 'sad'
  | 'tired'
  | 'cheering'
  | 'sleeping'

export type CompanionPageKey = 'home' | 'emotion' | 'analytics' | 'timeline' | 'habits' | 'tasks' | 'generic'

export type CompanionMode = 'floating' | 'embedded'

export type CompanionEmotionStatus = Record<EmotionKind, CompanionStatus>
