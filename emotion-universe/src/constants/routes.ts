export const ROUTES = {
  home: '/',
  login: '/login',
  register: '/register',
  forgotPassword: '/forgot-password',
  emotionLog: '/emotion-log',
  analytics: '/analytics',
  habits: '/habits',
  tasks: '/tasks',
  healing: '/healing',
  growth: '/growth',
  settings: '/settings',
} as const

export type RoutePath = (typeof ROUTES)[keyof typeof ROUTES]
