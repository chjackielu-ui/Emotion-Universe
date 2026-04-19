import type { EmotionKind } from '../emotion/types'
import type { TaskItem, TaskPriority } from './types'
import { getDateKey } from '../../utils/dateKey'

export { getDateKey }

export function createTask(input: { title: string; note?: string; priority: TaskPriority }): TaskItem {
  return {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    title: input.title.trim(),
    note: input.note?.trim() ? input.note.trim() : undefined,
    priority: input.priority,
    completed: false,
  }
}

export function getTodayStats(tasks: TaskItem[]) {
  const completed = tasks.filter((t) => t.completed).length
  return { completed, total: tasks.length }
}

export function pickCurrentEmotion(params: { draftEmotion: EmotionKind | null; lastEmotion: EmotionKind | null }) {
  return params.draftEmotion ?? params.lastEmotion
}

export function getRecommendedTasks(emotion: EmotionKind | null) {
  const base = [
    { title: '整理桌面 3 分钟', note: '只做最小范围：桌面或床边', priority: 'low' as const },
    { title: '写下下一步最小行动', note: '把任务拆成 10 分钟内可完成的一步', priority: 'medium' as const },
  ]

  if (!emotion) {
    return base
  }

  if (emotion === 'anxious') {
    return [
      { title: '列出 3 个可控点', note: '把注意力拉回可执行的部分', priority: 'medium' as const },
      { title: '把大任务拆成 1 小步', note: '只做第一步：10 分钟', priority: 'high' as const },
      { title: '清理消息通知', note: '关闭 1 个会分心的来源', priority: 'low' as const },
    ]
  }
  if (emotion === 'tired') {
    return [
      { title: '补水 + 伸展 2 分钟', note: '先恢复身体感受', priority: 'low' as const },
      { title: '完成一个低强度任务', note: '从整理文件或回复一条消息开始吧', priority: 'low' as const },
      { title: '设置 15 分钟休息', note: '恢复后再继续推进', priority: 'medium' as const },
    ]
  }
  if (emotion === 'sad') {
    return [
      { title: '完成一个温和的小行动', note: '从洗脸、开窗或走动 3 分钟开始', priority: 'low' as const },
      { title: '写下今天想感谢的一件小事', note: '不需要很宏大', priority: 'low' as const },
      { title: '给明天留一个轻目标', note: '只要一个可完成的小目标', priority: 'medium' as const },
    ]
  }
  if (emotion === 'calm' || emotion === 'happy') {
    return [
      { title: '推进一个关键任务 25 分钟', note: '用番茄钟只做一轮', priority: 'high' as const },
      { title: '复盘今天最有效的方法', note: '记录 1 条可复用经验', priority: 'medium' as const },
      { title: '提前准备明天第一步', note: '把启动成本降到最低', priority: 'medium' as const },
    ]
  }
  return [
    { title: '把情绪能量转成行动', note: '做一件小而明确的事', priority: 'medium' as const },
    { title: '完成一个 5 分钟任务', note: '先开始就赢了一半', priority: 'low' as const },
  ]
}

