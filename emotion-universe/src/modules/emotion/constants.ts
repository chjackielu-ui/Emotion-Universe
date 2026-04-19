import type { EmotionKind, EventCategory } from './types'

export interface EmotionMeta {
  key: EmotionKind
  label: string
  auraClass: string
  chipClass: string
}

export interface EventCategoryMeta {
  key: EventCategory
  label: string
}

export const EMOTION_OPTIONS: EmotionMeta[] = [
  { key: 'happy', label: '开心', auraClass: 'from-amber-300/45 to-orange-400/20', chipClass: 'border-amber-300/45' },
  { key: 'calm', label: '平静', auraClass: 'from-cyan-300/45 to-blue-400/20', chipClass: 'border-cyan-300/45' },
  { key: 'anxious', label: '焦虑', auraClass: 'from-violet-300/45 to-indigo-400/20', chipClass: 'border-violet-300/45' },
  { key: 'sad', label: '难过', auraClass: 'from-blue-300/45 to-slate-400/20', chipClass: 'border-blue-300/45' },
  { key: 'angry', label: '愤怒', auraClass: 'from-rose-300/45 to-red-500/20', chipClass: 'border-rose-300/45' },
  { key: 'tired', label: '疲惫', auraClass: 'from-teal-300/35 to-slate-500/25', chipClass: 'border-teal-300/35' },
]

export const EVENT_CATEGORIES: EventCategoryMeta[] = [
  { key: 'study', label: '学习' },
  { key: 'social', label: '人际' },
  { key: 'life', label: '生活' },
  { key: 'routine', label: '作息' },
  { key: 'family', label: '家庭' },
  { key: 'other', label: '其他' },
]

export const EMOTION_TAG_SUGGESTIONS = [
  '考试周',
  '赶DDL',
  '熬夜',
  '社团活动',
  '运动',
  '独处',
  '宿舍关系',
  '自我怀疑',
  '小确幸',
]
