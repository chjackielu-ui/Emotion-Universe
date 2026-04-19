import { create } from 'zustand'
import { apiFetch } from '../services/api/client'
import { storage } from '../services/storage/localStorage'
import { STORAGE_KEYS } from '../services/storage/keys'

export interface AppSettings {
  reducedMotion: boolean
  theme: 'cosmos' | 'aurora'
  backgroundEffects: boolean
  colorScheme: 'dark' | 'light'
}

interface AppState {
  appTitle: string
  settings: AppSettings
  loading: boolean
  loadFromServer: () => Promise<void>
  setTheme: (theme: AppSettings['theme']) => void
  setColorScheme: (scheme: AppSettings['colorScheme']) => void
  toggleReducedMotion: () => void
  toggleBackgroundEffects: () => void
}

const defaultSettings: AppSettings = {
  reducedMotion: false,
  theme: 'cosmos',
  backgroundEffects: true,
  colorScheme: 'light',
}

function normalizeTheme(theme: string): AppSettings['theme'] {
  if (theme === 'aurora' || theme === 'nebula') {
    return 'aurora'
  }
  return 'cosmos'
}

function normalizeScheme(scheme: string): AppSettings['colorScheme'] {
  return scheme === 'dark' ? 'dark' : 'light'
}

function getInitialSettings(): AppSettings {
  const cached = storage.get<Partial<AppSettings> | null>(STORAGE_KEYS.appSettings, null)
  if (!cached) return defaultSettings
  return {
    reducedMotion: Boolean(cached.reducedMotion),
    theme: normalizeTheme(String(cached.theme ?? defaultSettings.theme)),
    backgroundEffects: cached.backgroundEffects ?? defaultSettings.backgroundEffects,
    colorScheme: normalizeScheme(String(cached.colorScheme ?? defaultSettings.colorScheme)),
  }
}

function persistSettings(settings: AppSettings) {
  storage.set(STORAGE_KEYS.appSettings, settings)
}

export const useAppStore = create<AppState>((set) => ({
  appTitle: 'Emotion Universe',
  settings: getInitialSettings(),
  loading: false,
  loadFromServer: async () => {
    set({ loading: true })
    try {
      const data = await apiFetch<{
        reducedMotion: boolean
        theme: AppSettings['theme']
        backgroundEffects: boolean
        colorScheme: AppSettings['colorScheme']
        companionVisible: boolean
      }>('/api/settings')
      const nextSettings: AppSettings = {
        reducedMotion: data.reducedMotion,
        theme: normalizeTheme(data.theme),
        backgroundEffects: data.backgroundEffects,
        colorScheme: normalizeScheme(data.colorScheme),
      }
      persistSettings(nextSettings)
      set({ settings: nextSettings, loading: false })
    } catch {
      set({ loading: false })
    }
  },
  setTheme: (theme) =>
    set((state) => {
      const next = { ...state.settings, theme }
      persistSettings(next)
      void apiFetch<boolean>('/api/settings', {
        method: 'PUT',
        body: JSON.stringify({
          ...next,
          companionVisible: true,
        }),
      })
      return { settings: next }
    }),
  setColorScheme: (scheme) =>
    set((state) => {
      const next = { ...state.settings, colorScheme: scheme }
      persistSettings(next)
      void apiFetch<boolean>('/api/settings', {
        method: 'PUT',
        body: JSON.stringify({
          ...next,
          companionVisible: true,
        }),
      })
      return { settings: next }
    }),
  toggleReducedMotion: () =>
    set((state) => {
      const next = { ...state.settings, reducedMotion: !state.settings.reducedMotion }
      persistSettings(next)
      void apiFetch<boolean>('/api/settings', {
        method: 'PUT',
        body: JSON.stringify({
          ...next,
          companionVisible: true,
        }),
      })
      return { settings: next }
    }),
  toggleBackgroundEffects: () =>
    set((state) => {
      const next = { ...state.settings, backgroundEffects: !state.settings.backgroundEffects }
      persistSettings(next)
      void apiFetch<boolean>('/api/settings', {
        method: 'PUT',
        body: JSON.stringify({
          ...next,
          companionVisible: true,
        }),
      })
      return { settings: next }
    }),
}))
