export type TaskPriority = 'low' | 'medium' | 'high'

export interface TaskItem {
  id: string
  createdAt: string
  title: string
  note?: string
  priority: TaskPriority
  completed: boolean
  completedAt?: string
}

export type TasksByDate = Record<string, TaskItem[]>

