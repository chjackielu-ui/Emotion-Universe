import { create } from 'zustand'
import { STORAGE_KEYS } from '../services/storage/keys'
import { storage } from '../services/storage/localStorage'
import { apiFetch, ApiError } from '../services/api/client'

export interface User {
  id: string
  studentId: string
  name: string
  avatar: string
  createdAt: string
}

interface UserState {
  user: User | null
  login: (studentId: string, password: string) => Promise<{ ok: boolean; message?: string }>
  register: (studentId: string, password: string, confirmPassword: string) => Promise<{ ok: boolean; message?: string }>
  requestPasswordReset: (studentId: string) => Promise<{ ok: boolean; message?: string; resetToken?: string }>
  resetPassword: (params: {
    studentId: string
    resetToken: string
    newPassword: string
    confirmPassword: string
  }) => Promise<{ ok: boolean; message?: string }>
  bootstrap: () => Promise<void>
  logout: () => Promise<void>
}

function createAvatar(studentId: string) {
  const seed = studentId.slice(-2) || 'N'
  return `Nova-${seed}`
}

function isValidUser(value: unknown): value is User {
  if (!value || typeof value !== 'object') return false
  const candidate = value as Partial<User>
  return Boolean(
    candidate.id &&
      candidate.studentId &&
      candidate.name &&
      typeof candidate.id === 'string' &&
      typeof candidate.studentId === 'string' &&
      typeof candidate.name === 'string',
  )
}

function getInitialUser() {
  const token = storage.get<string | null>(STORAGE_KEYS.accessToken, null)
  if (!token) {
    return null
  }
  const rawUser = storage.get<unknown>(STORAGE_KEYS.user, null)
  if (!isValidUser(rawUser)) {
    storage.remove(STORAGE_KEYS.user)
    return null
  }
  return rawUser
}

export const useUserStore = create<UserState>((set) => ({
  user: getInitialUser(),
  bootstrap: async () => {
    const tokenAtStart = storage.get<string | null>(STORAGE_KEYS.accessToken, null)
    if (!tokenAtStart) {
      storage.remove(STORAGE_KEYS.user)
      set({ user: null })
      return
    }
    try {
      const profile = await apiFetch<{
        id: string
        studentId: string
        name: string
        avatar: string
        createdAt: string
      }>('/api/user/profile')
      const user: User = {
        id: profile.id,
        studentId: profile.studentId,
        name: profile.name,
        avatar: profile.avatar || createAvatar(profile.studentId),
        createdAt: profile.createdAt,
      }
      const tokenNow = storage.get<string | null>(STORAGE_KEYS.accessToken, null)
      if (tokenNow !== tokenAtStart) {
        return
      }
      storage.set(STORAGE_KEYS.user, user)
      set({ user })
    } catch {
      const tokenNow = storage.get<string | null>(STORAGE_KEYS.accessToken, null)
      if (tokenNow !== tokenAtStart) {
        return
      }
      storage.remove(STORAGE_KEYS.accessToken)
      storage.remove(STORAGE_KEYS.refreshToken)
      storage.remove(STORAGE_KEYS.user)
      set({ user: null })
    }
  },
  login: async (studentId, password) => {
    const id = studentId.trim()
    if (!id) return { ok: false, message: '学号不能为空。' }
    if (!password.trim()) return { ok: false, message: '密码不能为空。' }
    try {
      const data = await apiFetch<{
        accessToken: string
        refreshToken: string
        user: { id: string; studentId: string; name: string; avatar: string; createdAt: string }
      }>('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ studentId: id, password }),
      })
      storage.set(STORAGE_KEYS.accessToken, data.accessToken)
      storage.set(STORAGE_KEYS.refreshToken, data.refreshToken)
      const user: User = {
        id: data.user.id,
        studentId: data.user.studentId,
        name: data.user.name,
        avatar: data.user.avatar || createAvatar(data.user.studentId),
        createdAt: data.user.createdAt,
      }
      storage.set(STORAGE_KEYS.user, user)
      set({ user })
      return { ok: true }
    } catch (e) {
      if (e instanceof ApiError) return { ok: false, message: e.message }
      return { ok: false, message: '登录失败' }
    }
  },
  register: async (studentId, password, confirmPassword) => {
    const id = studentId.trim()
    if (!id) return { ok: false, message: '学号不能为空。' }
    if (!password.trim()) return { ok: false, message: '密码不能为空。' }
    if (password.trim().length < 4) return { ok: false, message: '密码至少 4 位。' }
    if (password !== confirmPassword) return { ok: false, message: '两次密码不一致。' }
    try {
      const data = await apiFetch<{
        accessToken: string
        refreshToken: string
        user: { id: string; studentId: string; name: string; avatar: string; createdAt: string }
      }>('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify({ studentId: id, name: `同学${id.slice(-2)}`, password, confirmPassword }),
      })
      storage.set(STORAGE_KEYS.accessToken, data.accessToken)
      storage.set(STORAGE_KEYS.refreshToken, data.refreshToken)
      const user: User = {
        id: data.user.id,
        studentId: data.user.studentId,
        name: data.user.name,
        avatar: data.user.avatar || createAvatar(data.user.studentId),
        createdAt: data.user.createdAt,
      }
      storage.set(STORAGE_KEYS.user, user)
      set({ user })
      return { ok: true }
    } catch (e) {
      if (e instanceof ApiError) return { ok: false, message: e.message }
      return { ok: false, message: '注册失败' }
    }
  },
  requestPasswordReset: async (studentId) => {
    const id = studentId.trim()
    if (!id) return { ok: false, message: '学号不能为空。' }
    try {
      const data = await apiFetch<{ studentId: string; resetToken?: string }>('/api/auth/forgot-password', {
        method: 'POST',
        body: JSON.stringify({ studentId: id }),
      })
      return { ok: true, resetToken: data.resetToken }
    } catch (e) {
      if (e instanceof ApiError) return { ok: false, message: e.message }
      return { ok: false, message: '发送失败' }
    }
  },
  resetPassword: async ({ studentId, resetToken, newPassword, confirmPassword }) => {
    const id = studentId.trim()
    if (!id) return { ok: false, message: '学号不能为空。' }
    if (!resetToken.trim()) return { ok: false, message: '重置码不能为空。' }
    if (!newPassword.trim()) return { ok: false, message: '密码不能为空。' }
    if (newPassword.trim().length < 4) return { ok: false, message: '密码至少 4 位。' }
    if (newPassword !== confirmPassword) return { ok: false, message: '两次密码不一致。' }
    try {
      await apiFetch<boolean>('/api/auth/reset-password', {
        method: 'POST',
        body: JSON.stringify({ studentId: id, resetToken, newPassword, confirmPassword }),
      })
      return { ok: true }
    } catch (e) {
      if (e instanceof ApiError) return { ok: false, message: e.message }
      return { ok: false, message: '重置失败' }
    }
  },
  logout: async () => {
    storage.remove(STORAGE_KEYS.accessToken)
    storage.remove(STORAGE_KEYS.refreshToken)
    storage.remove(STORAGE_KEYS.user)
    set({ user: null })
  },
}))

