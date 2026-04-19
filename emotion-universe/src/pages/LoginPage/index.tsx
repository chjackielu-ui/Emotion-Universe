import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Button, Card, Input, PageShell, Tag, Toast, type ToastItem } from '../../components/ui'
import { AuthShell } from '../../components/AuthShell'
import { ROUTES } from '../../constants/routes'
import { useUserStore } from '../../store'
import { useState } from 'react'

export function LoginPage() {
  const navigate = useNavigate()
  const login = useUserStore((s) => s.login)
  const [studentId, setStudentId] = useState('')
  const [password, setPassword] = useState('')
  const [toasts, setToasts] = useState<ToastItem[]>([])
  const [submitting, setSubmitting] = useState(false)

  const pushToast = (message: string, tone: ToastItem['tone']) => {
    const id = crypto.randomUUID()
    setToasts((cur) => [...cur, { id, message, tone }])
    window.setTimeout(() => setToasts((cur) => cur.filter((t) => t.id !== id)), 2200)
  }

  const submit = async () => {
    if (submitting) return
    setSubmitting(true)
    const result = await login(studentId, password)
    if (!result.ok) {
      pushToast(result.message ?? '登录失败', 'warning')
      setSubmitting(false)
      return
    }
    pushToast(`欢迎进入你的情绪宇宙`, 'success')
    window.setTimeout(() => navigate(ROUTES.home, { replace: true }), 520)
  }

  return (
    <AuthShell>
      <PageShell className="space-y-4">
        <div className="text-center">
          <Tag>Emotion Universe</Tag>
          <h1 className="mt-3 text-3xl font-semibold text-[color:var(--text-primary)]">进入宇宙</h1>
          <p className="mt-2 eu-body">登录后，你的记录、行动与成长会被稳定保存。</p>
        </div>

        <Card className="relative space-y-4 overflow-hidden">
          <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(138,154,255,0.18),transparent_40%),radial-gradient(circle_at_85%_80%,rgba(92,224,210,0.10),transparent_45%)]" />
          <div className="relative z-10 space-y-4">
            <Input label="学号" placeholder="请输入学号" value={studentId} onChange={(e) => setStudentId(e.target.value)} />
            <Input
              label="密码"
              placeholder="请输入密码"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <div className="flex flex-wrap gap-2">
              <motion.div className="flex-1" whileTap={{ scale: 0.99 }}>
                <Button onClick={submit} className="w-full" disabled={submitting}>
                  {submitting ? '正在进入…' : '登录'}
                </Button>
              </motion.div>
              <Button variant="secondary" onClick={() => navigate(ROUTES.register)} className="flex-1" disabled={submitting}>
                注册
              </Button>
            </div>
            <div className="flex items-center justify-between">
              <button
                type="button"
                data-cursor="button"
                className="eu-link text-sm"
                onClick={() => navigate(ROUTES.forgotPassword)}
                disabled={submitting}
              >
                找回密码
              </button>
              <p className="eu-caption">已接入后端 · 仅用于本地联调</p>
            </div>
          </div>
        </Card>
      </PageShell>
      <Toast items={toasts} />
    </AuthShell>
  )
}

