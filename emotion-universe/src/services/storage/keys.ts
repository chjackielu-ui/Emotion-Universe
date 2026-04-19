export const STORAGE_KEYS = {
  appSettings: 'eu:appSettings',
  companionVisible: 'eu:companionVisible',
  user: 'eu:user',
  accessToken: 'eu:accessToken',
  refreshToken: 'eu:refreshToken',
  emotionEntries: 'eu:emotionEntries',
  emotionDraft: 'eu:emotionDraft',
  habitsRecords: 'eu:habitsRecords',
  tasksByDate: 'eu:tasksByDate',
  activeCompanionTask: 'eu:activeCompanionTask',
  novaFloating: 'eu:novaFloating',
} as const

export type StorageKey = (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS]
