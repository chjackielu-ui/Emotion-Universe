import { create } from 'zustand'
import { apiFetch } from '../services/api/client'
import { storage } from '../services/storage/localStorage'
import { STORAGE_KEYS } from '../services/storage/keys'

export type NovaSide = 'left' | 'right'

interface NovaFloatingState {
  side: NovaSide
  y: number
}

const defaultFloating: NovaFloatingState = {
  side: 'right',
  // 默认放在右侧中下区域（相对可用高度的比例）
  y: 0.62,
}

function getInitialFloating(): NovaFloatingState {
  const cached = storage.get<Partial<NovaFloatingState> | null>(STORAGE_KEYS.novaFloating, null)
  if (!cached) return defaultFloating
  return {
    side: cached.side === 'left' ? 'left' : 'right',
    y: typeof cached.y === 'number' ? Math.min(0.9, Math.max(0.1, cached.y)) : defaultFloating.y,
  }
}

interface CompanionUiState {
  visible: boolean
  floating: NovaFloatingState
  loadFromServer: () => Promise<void>
  setVisible: (visible: boolean) => void
  toggleVisible: () => void
  setFloating: (next: NovaFloatingState) => void
}

export const useCompanionStore = create<CompanionUiState>((set) => ({
  visible: true,
  floating: getInitialFloating(),
  loadFromServer: async () => {
    try {
      const data = await apiFetch<{ companionVisible: boolean }>('/api/settings')
      set({ visible: data.companionVisible })
    } catch {
      // ignore
    }
  },
  setVisible: (visible) =>
    set(() => {
      void apiFetch<boolean>('/api/settings', {
        method: 'PUT',
        body: JSON.stringify({ companionVisible: visible }),
      })
      return { visible }
    }),
  toggleVisible: () =>
    set((state) => {
      const next = !state.visible
      void apiFetch<boolean>('/api/settings', {
        method: 'PUT',
        body: JSON.stringify({ companionVisible: next }),
      })
      return { visible: next }
    }),
  setFloating: (next) =>
    set(() => {
      storage.set(STORAGE_KEYS.novaFloating, next)
      return { floating: next }
    }),
}))
