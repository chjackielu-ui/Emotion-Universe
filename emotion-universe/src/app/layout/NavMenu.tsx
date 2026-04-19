import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ROUTES, type RoutePath } from '../../constants/routes'

interface NavItem {
  label: string
  path: RoutePath
  icon: string
}

const navItems: NavItem[] = [
  { label: '首页', path: ROUTES.home, icon: '✦' },
  { label: '情绪记录', path: ROUTES.emotionLog, icon: '◉' },
  { label: '情绪分析', path: ROUTES.analytics, icon: '◌' },
  { label: '习惯打卡', path: ROUTES.habits, icon: '◎' },
  { label: '任务陪伴', path: ROUTES.tasks, icon: '☍' },
  { label: '治愈互动', path: ROUTES.healing, icon: '✧' },
  { label: '成长档案', path: ROUTES.growth, icon: '◇' },
  { label: '设置', path: ROUTES.settings, icon: '⚙' },
]

export function NavMenu() {
  const location = useLocation()
  const [isCollapsed, setIsCollapsed] = useState(false)
  const lastScrollRef = useRef(0)
  const collapseTimerRef = useRef<number | null>(null)

  const activeItem = useMemo(
    () => navItems.find((item) => item.path === location.pathname) ?? navItems[0],
    [location.pathname],
  )

  useEffect(() => {
    const onScroll = () => {
      const current = window.scrollY
      const previous = lastScrollRef.current
      const delta = current - previous
      const threshold = 110

      if (current <= threshold) {
        setIsCollapsed(false)
      } else if (delta > 8) {
        setIsCollapsed(true)
      } else if (delta < -6) {
        setIsCollapsed(false)
      }

      lastScrollRef.current = current
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    return () => {
      if (collapseTimerRef.current) {
        window.clearTimeout(collapseTimerRef.current)
      }
    }
  }, [])

  const scheduleCollapse = () => {
    if (collapseTimerRef.current) {
      window.clearTimeout(collapseTimerRef.current)
    }
    if (window.scrollY <= 110) {
      return
    }
    collapseTimerRef.current = window.setTimeout(() => {
      setIsCollapsed(true)
    }, 650)
  }

  const openCapsule = () => {
    if (collapseTimerRef.current) {
      window.clearTimeout(collapseTimerRef.current)
    }
    setIsCollapsed(false)
  }

  return (
    <div className="relative mb-4 h-16 md:h-[74px]">
      <div
        className="fixed left-1/2 top-4 z-40 -translate-x-1/2 md:top-5"
        onMouseEnter={openCapsule}
        onMouseLeave={scheduleCollapse}
        onClick={() => {
          if (isCollapsed) {
            openCapsule()
          }
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          {isCollapsed ? (
            <motion.div
              key="collapsed"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="eu-glass flex w-[248px] items-center justify-between rounded-full px-3 py-2"
            >
              <div className="flex items-center gap-2">
                <span className="text-sm text-[color:var(--secondary)]">{activeItem.icon}</span>
                <span className="text-sm font-medium text-[color:var(--text-primary)]">{activeItem.label}</span>
                <motion.span
                  className="h-1.5 w-1.5 rounded-full bg-[color:var(--primary)]"
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 1.6, repeat: Number.POSITIVE_INFINITY }}
                />
              </div>
              <span className="text-xs text-[color:var(--text-secondary)]">展开</span>
            </motion.div>
          ) : (
            <motion.div
              key="expanded"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.24, ease: 'easeOut' }}
              className="eu-glass grid w-[min(980px,calc(100vw-2.25rem))] gap-2 rounded-[20px] p-2 md:grid-cols-4"
            >
              <LayoutGroup>
                {navItems.map((item) => {
                  const isActive = item.path === location.pathname

                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className="group relative overflow-hidden rounded-[12px] border border-transparent px-3 py-2 text-sm transition"
                    >
                      {isActive ? (
                        <motion.span
                          layoutId="active-nav-item"
                          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                          className="absolute inset-0 rounded-[12px] border border-[var(--border-color)] bg-[var(--surface-overlay)] shadow-[var(--shadow-soft)]"
                        />
                      ) : null}
                      <span className="relative z-10 flex items-center gap-1.5 text-[color:var(--text-secondary)] transition group-hover:text-[color:var(--text-primary)]">
                        <span className="text-xs">{item.icon}</span>
                        <span className={isActive ? 'text-[color:var(--text-primary)]' : ''}>{item.label}</span>
                      </span>
                    </Link>
                  )
                })}
              </LayoutGroup>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
