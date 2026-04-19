import { apiFetch } from '../api/client'

export interface ExportBundle {
  exportedAt: string
  appSettings: unknown
  emotionEntries: unknown
  habitsRecords: unknown
  tasksByDate: unknown
}

export async function buildExportBundle(): Promise<ExportBundle> {
  return await apiFetch<ExportBundle>('/api/export')
}

export function downloadJson(filename: string, payload: unknown) {
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}

export function clearAllLocalData() {
  localStorage.clear()
}

