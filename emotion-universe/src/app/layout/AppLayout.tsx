import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { NavMenu } from './NavMenu'
import { AppRouter } from '../router'
import { useAppStore, useCompanionStore, useEmotionStore, useTasksStore, useUserStore, useHabitsStore } from '../../store'
import { GlobalNova, emotionToCompanionStatus, type CompanionPageKey, type CompanionStatus } from '../../modules/companion'
import { getDateKey } from '../../utils/dateKey'

export function AppLayout() {
  const location = useLocation()
  const navigate = useNavigate()
  const title = useAppStore((state) => state.appTitle)
  const companionVisible = useCompanionStore((state) => state.visible)
  const currentEmotion = useEmotionStore((state) => state.draft.emotion)
  const user = useUserStore((s) => s.user)
  const logout = useUserStore((s) => s.logout)
  const bootstrap = useUserStore((s) => s.bootstrap)
  const loadSettings = useAppStore((s) => s.loadFromServer)
  const loadNova = useCompanionStore((s) => s.loadFromServer)
  const loadEmotions = useEmotionStore((s) => s.loadFromServer)
  const loadHabits = useHabitsStore((s) => s.loadFromServer)
  const loadTasksForDate = useTasksStore((s) => s.loadForDate)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement | null>(null)
  const studentIdDisplay = typeof user?.studentId === 'string' ? user.studentId : ''
  const studentSuffix = studentIdDisplay ? studentIdDisplay.slice(-2) : '--'

  const isAuthRoute =
    location.pathname === '/login' ||
    location.pathname === '/register' ||
    location.pathname === '/forgot-password'

  const getPageKey = (): CompanionPageKey => {
    if (location.pathname === '/') return 'home'
    if (location.pathname === '/emotion-log') return 'emotion'
    if (location.pathname === '/analytics') return 'analytics'
    if (location.pathname === '/growth') return 'timeline'
    if (location.pathname === '/habits') return 'habits'
    if (location.pathname === '/tasks') return 'tasks'
    return 'generic'
  }

  const pageKey = getPageKey()
  const status: CompanionStatus =
    location.pathname === '/emotion-log' && currentEmotion ? emotionToCompanionStatus[currentEmotion] : 'default'

  useEffect(() => {
    void bootstrap()
  }, [bootstrap])

  useEffect(() => {
    if (!user) return
    void loadSettings()
    void loadNova()
    void loadEmotions()
    void loadHabits()
    void loadTasksForDate(getDateKey())
  }, [loadEmotions, loadHabits, loadNova, loadSettings, loadTasksForDate, user])

  useEffect(() => {
    if (!userMenuOpen) return
    const onDown = (e: MouseEvent) => {
      if (!menuRef.current) return
      if (e.target instanceof Node && !menuRef.current.contains(e.target)) {
        setUserMenuOpen(false)
      }
    }
    window.addEventListener('mousedown', onDown)
    return () => window.removeEventListener('mousedown', onDown)
  }, [userMenuOpen])

  return (
    <div className="relative isolate min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute left-[-180px] top-[-140px] h-[420px] w-[420px] rounded-full bg-[var(--bg-orb-1)] blur-[120px]" />
      <div className="pointer-events-none absolute right-[-160px] top-1/3 h-[360px] w-[360px] rounded-full bg-[var(--bg-orb-2)] blur-[120px]" />
      <div className="pointer-events-none absolute bottom-[-120px] left-1/2 h-[280px] w-[520px] -translate-x-1/2 rounded-full bg-[var(--bg-orb-3)] blur-[110px]" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-5 pt-24 md:px-6 md:pt-32">
        {!isAuthRoute ? (
          <>
            <header className="eu-glass relative z-20 mb-5 rounded-[22px] p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h1 className="text-2xl font-bold text-[color:var(--text-primary)] md:text-3xl">{title}</h1>
                  <p className="mt-1 eu-body">大学生情绪记录、分析、陪伴与成长平台</p>
                </div>

                {user ? (
                  <div className="relative" ref={menuRef}>
                    <button
                      type="button"
                      data-cursor="button"
                      onClick={() => setUserMenuOpen((v) => !v)}
                      className="eu-glass flex items-center gap-3 rounded-[16px] px-3 py-2 text-[color:var(--text-primary)]"
                    >
                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-color)] bg-[var(--surface-overlay)] text-sm text-[color:var(--text-primary)]">
                        {studentSuffix}
                      </span>
                      <div className="text-left">
                        <p className="text-sm font-semibold text-[color:var(--text-primary)]">{user.name}</p>
                        <p className="eu-caption">已登录 · {studentIdDisplay || '未知学号'}</p>
                      </div>
                    </button>

                    {userMenuOpen ? (
                      <div className="eu-glass absolute right-0 top-[54px] z-[70] w-[280px] rounded-[18px] p-4">
                        <p className="text-sm font-semibold text-[color:var(--text-primary)]">用户资料</p>
                        <p className="mt-1 eu-caption">姓名：{user.name}</p>
                        <p className="mt-1 eu-caption">学号：{studentIdDisplay || '未知学号'}</p>
                        <p className="eu-caption">
                          创建时间：{new Date(user.createdAt).toLocaleString('zh-CN')}
                        </p>
                        <div className="mt-3 flex gap-2">
                          <button
                            type="button"
                            data-cursor="button"
                            className="rounded-[12px] border border-[var(--border-color)] bg-[var(--surface-overlay)] px-3 py-2 text-sm text-[color:var(--text-primary)] hover:brightness-[1.04]"
                            onClick={() => {
                              void logout()
                              setUserMenuOpen(false)
                              navigate('/login', { replace: true })
                            }}
                          >
                            退出登录
                          </button>
                          <button
                            type="button"
                            data-cursor="button"
                            className="rounded-[12px] border border-[var(--border-color)] bg-[var(--surface-overlay)] px-3 py-2 text-sm text-[color:var(--text-secondary)] hover:brightness-[1.04] hover:text-[color:var(--text-primary)]"
                            onClick={() => setUserMenuOpen(false)}
                          >
                            关闭
                          </button>
                        </div>
                      </div>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </header>
            <NavMenu />
          </>
        ) : null}
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28 }}
          className={isAuthRoute ? 'mt-0' : 'eu-glass mt-5 rounded-[22px] p-5 md:p-6'}
        >
          <AppRouter />
        </motion.main>
      </div>
      {companionVisible && !isAuthRoute ? <GlobalNova page={pageKey} status={status} /> : null}
    </div>
  )
}
