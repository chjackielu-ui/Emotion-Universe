import type { PropsWithChildren } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { ROUTES } from '../../constants/routes'
import { useUserStore } from '../../store'
import { storage } from '../../services/storage/localStorage'
import { STORAGE_KEYS } from '../../services/storage/keys'

function hasValidSession(user: ReturnType<typeof useUserStore.getState>['user']) {
  const accessToken = storage.get<string | null>(STORAGE_KEYS.accessToken, null)
  return Boolean(user && accessToken)
}

export function RequireAuth({ children }: PropsWithChildren) {
  const user = useUserStore((s) => s.user)
  const location = useLocation()
  if (!hasValidSession(user)) {
    return <Navigate to={ROUTES.login} replace state={{ from: location.pathname }} />
  }
  return children
}

export function PublicOnly({ children }: PropsWithChildren) {
  const user = useUserStore((s) => s.user)
  if (hasValidSession(user)) {
    return <Navigate to={ROUTES.home} replace />
  }
  return children
}

