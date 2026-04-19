import { create } from 'zustand'
import type { EmotionDraft, EmotionEntry } from '../modules/emotion/types'
import { apiFetch } from '../services/api/client'

interface EmotionState {
  entries: EmotionEntry[]
  draft: EmotionDraft
  loading: boolean
  loadFromServer: () => Promise<void>
  addEntry: (entry: Omit<EmotionEntry, 'id' | 'createdAt'>) => Promise<{ ok: boolean; message?: string }>
  setDraft: (draft: EmotionDraft) => Promise<void>
  resetDraft: () => void
}

const defaultDraft: EmotionDraft = {
  emotion: null,
  intensity: 50,
  category: null,
  note: '',
  tags: [],
}

export const useEmotionStore = create<EmotionState>((set) => ({
  entries: [],
  draft: defaultDraft,
  loading: false,
  loadFromServer: async () => {
    set({ loading: true })
    try {
      const [entriesResult, draftResult] = await Promise.allSettled([
        apiFetch<EmotionEntry[]>('/api/emotions?range=all'),
        apiFetch<EmotionDraft>('/api/emotions/draft'),
      ])
      set((state) => ({
        entries: entriesResult.status === 'fulfilled' ? entriesResult.value : state.entries,
        draft: draftResult.status === 'fulfilled' ? draftResult.value : state.draft,
        loading: false,
      }))
    } catch {
      set({ loading: false })
    }
  },
  addEntry: async (entry) => {
    try {
      const created = await apiFetch<EmotionEntry>('/api/emotions', { method: 'POST', body: JSON.stringify(entry) })
      set((state) => ({ entries: [created, ...state.entries] }))
      return { ok: true }
    } catch (e) {
      const message = e instanceof Error ? e.message : '保存失败'
      return { ok: false, message }
    }
  },
  setDraft: async (draft) => {
    set({ draft })
    try {
      await apiFetch<boolean>('/api/emotions/draft', { method: 'PUT', body: JSON.stringify(draft) })
    } catch {
      // ignore network errors; draft stays in memory
    }
  },
  resetDraft: () =>
    set(() => {
      return { draft: defaultDraft }
    }),
}))
