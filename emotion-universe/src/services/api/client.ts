import { STORAGE_KEYS } from '../storage/keys'
import { storage } from '../storage/localStorage'

export type ApiEnvelope<T> = { code: number; message: string; data: T }

function getApiBase() {
  return (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? 'http://127.0.0.1:8787'
}

export class ApiError extends Error {
  code: number
  constructor(code: number, message: string) {
    super(message)
    this.code = code
  }
}

export async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const base = getApiBase().replace(/\/+$/, '')
  const url = `${base}${path.startsWith('/') ? path : `/${path}`}`
  const accessToken = storage.get<string | null>(STORAGE_KEYS.accessToken, null)

  const res = await fetch(url, {
    ...init,
    headers: {
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
  })

  const json = (await res.json().catch(() => null)) as ApiEnvelope<T> | null
  if (!json) {
    throw new ApiError(res.status, '服务响应异常')
  }
  if (json.code !== 0) {
    throw new ApiError(json.code, json.message || '请求失败')
  }
  return json.data
}

