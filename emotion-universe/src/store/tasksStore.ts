import { create } from 'zustand'
import type { TaskItem, TasksByDate } from '../modules/tasks/types'
import { getDateKey } from '../utils/dateKey'
import { apiFetch } from '../services/api/client'

interface TasksState {
  tasksByDate: TasksByDate
  getTasksForDate: (dateKey: string) => TaskItem[]
  loadingByDate: Record<string, boolean>
  loadForDate: (dateKey: string) => Promise<void>
  addTask: (dateKey: string, task: Omit<TaskItem, 'id' | 'createdAt' | 'completed' | 'completedAt'>) => Promise<void>
  updateTask: (dateKey: string, task: TaskItem) => Promise<void>
  deleteTask: (dateKey: string, taskId: string) => Promise<void>
  toggleComplete: (dateKey: string, taskId: string) => Promise<void>
}

export const useTasksStore = create<TasksState>((set, get) => ({
  tasksByDate: {},
  loadingByDate: {},
  getTasksForDate: (dateKey) => get().tasksByDate[dateKey] ?? [],
  loadForDate: async (dateKey) => {
    set((s) => ({ loadingByDate: { ...s.loadingByDate, [dateKey]: true } }))
    try {
      const list = await apiFetch<TaskItem[]>(`/api/tasks?dateKey=${encodeURIComponent(dateKey)}`)
      set((s) => ({
        tasksByDate: { ...s.tasksByDate, [dateKey]: list },
        loadingByDate: { ...s.loadingByDate, [dateKey]: false },
      }))
    } catch {
      set((s) => ({ loadingByDate: { ...s.loadingByDate, [dateKey]: false } }))
    }
  },
  addTask: async (dateKey, task) => {
    try {
      const created = await apiFetch<TaskItem>('/api/tasks', { method: 'POST', body: JSON.stringify({ dateKey, ...task }) })
      set((state) => ({
        tasksByDate: { ...state.tasksByDate, [dateKey]: [created, ...(state.tasksByDate[dateKey] ?? [])] },
      }))
    } catch {
      // ignore
    }
  },
  updateTask: async (dateKey, task) => {
    try {
      await apiFetch<boolean>(`/api/tasks/${encodeURIComponent(task.id)}`, {
        method: 'PUT',
        body: JSON.stringify({ title: task.title, note: task.note, priority: task.priority }),
      })
      set((state) => {
        const list = state.tasksByDate[dateKey] ?? []
        const nextList = list.map((item) => (item.id === task.id ? task : item))
        return { tasksByDate: { ...state.tasksByDate, [dateKey]: nextList } }
      })
    } catch {
      // ignore
    }
  },
  deleteTask: async (dateKey, taskId) => {
    try {
      await apiFetch<boolean>(`/api/tasks/${encodeURIComponent(taskId)}`, { method: 'DELETE' })
      set((state) => {
        const list = state.tasksByDate[dateKey] ?? []
        const nextList = list.filter((item) => item.id !== taskId)
        return { tasksByDate: { ...state.tasksByDate, [dateKey]: nextList } }
      })
    } catch {
      // ignore
    }
  },
  toggleComplete: async (dateKey, taskId) => {
    try {
      const result = await apiFetch<{ id: string; completed: boolean; completedAt?: string }>(
        `/api/tasks/${encodeURIComponent(taskId)}/toggle-complete`,
        { method: 'POST' },
      )
      set((state) => {
        const list = state.tasksByDate[dateKey] ?? []
        const nextList = list.map((item) =>
          item.id === taskId ? { ...item, completed: result.completed, completedAt: result.completedAt } : item,
        )
        return { tasksByDate: { ...state.tasksByDate, [dateKey]: nextList } }
      })
    } catch {
      // ignore
    }
  },
}))

export function useTodayTasks() {
  const dateKey = getDateKey()
  const tasksByDate = useTasksStore((s) => s.tasksByDate)
  const tasks = tasksByDate[dateKey] ?? []
  const loadForDate = useTasksStore((s) => s.loadForDate)
  return { dateKey, tasks, loadForDate }
}

