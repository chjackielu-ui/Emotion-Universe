import { Navigate, Route, Routes } from 'react-router-dom'
import { ROUTES } from '../../constants/routes'
import { RequireAuth, PublicOnly } from './guards'
import { HomePage } from '../../pages/HomePage'
import { LoginPage } from '../../pages/LoginPage'
import { RegisterPage } from '../../pages/RegisterPage'
import { ForgotPasswordPage } from '../../pages/ForgotPasswordPage'
import { EmotionLogPage } from '../../pages/EmotionLogPage'
import { AnalyticsPage } from '../../pages/AnalyticsPage'
import { HabitsPage } from '../../pages/HabitsPage'
import { TasksPage } from '../../pages/TasksPage'
import { HealingPage } from '../../pages/HealingPage'
import { GrowthPage } from '../../pages/GrowthPage'
import { SettingsPage } from '../../pages/SettingsPage'

export function AppRouter() {
  return (
    <Routes>
      <Route
        path={ROUTES.login}
        element={
          <PublicOnly>
            <LoginPage />
          </PublicOnly>
        }
      />
      <Route
        path={ROUTES.register}
        element={
          <PublicOnly>
            <RegisterPage />
          </PublicOnly>
        }
      />
      <Route
        path={ROUTES.forgotPassword}
        element={
          <PublicOnly>
            <ForgotPasswordPage />
          </PublicOnly>
        }
      />

      <Route
        path={ROUTES.home}
        element={
          <RequireAuth>
            <HomePage />
          </RequireAuth>
        }
      />
      <Route
        path={ROUTES.emotionLog}
        element={
          <RequireAuth>
            <EmotionLogPage />
          </RequireAuth>
        }
      />
      <Route
        path={ROUTES.analytics}
        element={
          <RequireAuth>
            <AnalyticsPage />
          </RequireAuth>
        }
      />
      <Route
        path={ROUTES.habits}
        element={
          <RequireAuth>
            <HabitsPage />
          </RequireAuth>
        }
      />
      <Route
        path={ROUTES.tasks}
        element={
          <RequireAuth>
            <TasksPage />
          </RequireAuth>
        }
      />
      <Route
        path={ROUTES.healing}
        element={
          <RequireAuth>
            <HealingPage />
          </RequireAuth>
        }
      />
      <Route
        path={ROUTES.growth}
        element={
          <RequireAuth>
            <GrowthPage />
          </RequireAuth>
        }
      />
      <Route
        path={ROUTES.settings}
        element={
          <RequireAuth>
            <SettingsPage />
          </RequireAuth>
        }
      />
      <Route path="*" element={<Navigate to={ROUTES.home} replace />} />
    </Routes>
  )
}
