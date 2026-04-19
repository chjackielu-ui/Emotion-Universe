import { create } from 'zustand'
import type { HabitId, HabitRecordMap } from '../modules/habits/types'
import { getDateKey } from '../utils/dateKey'
import { apiFetch } from '../services/api/client'

interface HabitsState {
  records: HabitRecordMap
  loading: boolean
  loadFromServer: () => Promise<void>
  toggleTodayHabit: (habitId: HabitId) => Promise<void>
}

export const useHabitsStore = create<HabitsState>((set) => ({
  records: {},
  loading: false,
  loadFromServer: async () => {
    set({ loading: true })
    try {
      const records = await apiFetch<HabitRecordMap>('/api/habits/records')
      set({ records, loading: false })
    } catch {
      set({ loading: false })
    }
  },
  toggleTodayHabit: async (habitId) => {
    const dateKey = getDateKey()
    try {
      const result = await apiFetch<{ habitId: HabitId; dateKey: string; completed: boolean }>('/api/habits/toggle', {
        method: 'POST',
        body: JSON.stringify({ habitId, dateKey }),
      })
      set((state) => ({
        records: {
          ...state.records,
          [habitId]: {
            ...(state.records[habitId] ?? {}),
            [result.dateKey]: result.completed,
          },
        },
      }))
    } catch {
      // ignore
    }
  },
}))
