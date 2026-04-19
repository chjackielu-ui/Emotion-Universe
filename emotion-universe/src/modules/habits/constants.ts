import type { HabitDefinition } from './types'

export const HABIT_DEFINITIONS: HabitDefinition[] = [
  {
    id: 'sleep',
    name: '睡眠',
    description: '保证充足睡眠时长，修复情绪能量。',
    icon: '🌙',
    toneClass: 'from-indigo-300/35 to-blue-500/20',
    category: 'health',
  },
  {
    id: 'water',
    name: '喝水',
    description: '维持基础水分摄入，让身体保持清醒。',
    icon: '💧',
    toneClass: 'from-cyan-300/35 to-sky-500/20',
    category: 'health',
  },
  {
    id: 'exercise',
    name: '运动',
    description: '低负荷活动也能改善压力堆积。',
    icon: '🏃',
    toneClass: 'from-emerald-300/35 to-teal-500/20',
    category: 'health',
  },
  {
    id: 'study',
    name: '学习',
    description: '保持学习节奏，降低临时焦虑。',
    icon: '📘',
    toneClass: 'from-violet-300/35 to-indigo-500/20',
    category: 'focus',
  },
  {
    id: 'earlySleep',
    name: '早睡',
    description: '规律作息是情绪稳定的底层能力。',
    icon: '⏰',
    toneClass: 'from-rose-300/35 to-purple-500/20',
    category: 'routine',
  },
]
