import { ROUTES, type RoutePath } from '../../constants/routes'
import type { CompanionPageKey } from './types'

export interface NovaSuggestion {
  id: string
  title: string
  description?: string
  route: RoutePath
  tag?: string
  pages?: CompanionPageKey[]
}

export const novaSuggestions: NovaSuggestion[] = [
  {
    id: 'log-emotion',
    title: '去记录一下今天的心情',
    description: '把当下感受写下来，会更清晰。',
    route: ROUTES.emotionLog,
    tag: '记录',
    pages: ['home', 'emotion', 'tasks', 'generic'],
  },
  {
    id: 'view-analytics',
    title: '看看这周的情绪变化',
    description: '从趋势里看见自己的节奏。',
    route: ROUTES.analytics,
    tag: '分析',
    pages: ['home', 'emotion', 'analytics', 'generic'],
  },
  {
    id: 'small-task',
    title: '先完成一个很小的任务',
    description: '把今天变得可完成一点点。',
    route: ROUTES.tasks,
    tag: '任务',
    pages: ['emotion', 'analytics', 'tasks', 'generic'],
  },
  {
    id: 'breathing-healing',
    title: '做一次呼吸训练',
    description: '让呼吸先带你慢下来。',
    route: ROUTES.healing,
    tag: '疗愈',
    pages: ['emotion', 'tasks', 'generic'],
  },
  {
    id: 'growth-timeline',
    title: '看看你的成长轨迹',
    description: '回顾也能带来一点力量。',
    route: ROUTES.growth,
    tag: '成长',
    pages: ['tasks', 'timeline', 'generic'],
  },
  {
    id: 'habit-check',
    title: '检查一下今天的习惯打卡',
    description: '一点稳定感，来自重复的小行动。',
    route: ROUTES.habits,
    tag: '习惯',
    pages: ['home', 'habits', 'analytics', 'generic'],
  },
]

