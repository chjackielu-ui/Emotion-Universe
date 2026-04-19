import type { StorageKey } from './keys'

export const storage = {
  get<T>(key: StorageKey, fallback: T): T {
    try {
      const raw = localStorage.getItem(key)
      if (!raw) {
        return fallback
      }
      return JSON.parse(raw) as T
    } catch {
      return fallback
    }
  },
  set<T>(key: StorageKey, value: T): void {
    localStorage.setItem(key, JSON.stringify(value))
  },
  remove(key: StorageKey): void {
    localStorage.removeItem(key)
  },
}
