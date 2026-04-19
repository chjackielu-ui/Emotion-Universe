import { useNavigate } from 'react-router-dom'
import { Button, Card, Input, PageShell, Tag, Toast, type ToastItem } from '../../components/ui'
import { AuthShell } from '../../components/AuthShell'
import { ROUTES } from '../../constants/routes'
import { useUserStore } from '../../store'
import { useState } from 'react'

export function RegisterPage() {
  const navigate = useNavigate()
  const register = useUserStore((s) => s.register)
  const [studentId, setStudentId] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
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
    const result = await register(studentId, password, confirmPassword)
    if (!result.ok) {
      pushToast(result.message ?? '注册失败', 'warning')
      setSubmitting(false)
      return
    }
    pushToast('注册成功，已为你登录', 'success')
    window.setTimeout(() => navigate(ROUTES.home, { replace: true }), 450)
  }

  return (
    <AuthShell>
      <PageShell className="space-y-4">
        <div className="text-center">
          <Tag>Emotion Universe</Tag>
          <h1 className="mt-3 text-3xl font-semibold text-[color:var(--text-primary)]">创建本地账号</h1>
          <p className="mt-2 eu-body">只存储在你的浏览器里，用于保存宇宙档案。</p>
        </div>

        <Card className="relative space-y-4 overflow-hidden">
          <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(138,154,255,0.14),transparent_42%),radial-gradient(circle_at_85%_80%,rgba(92,224,210,0.10),transparent_45%)]" />
          <div className="relative z-10 space-y-4">
            <Input label="学号" placeholder="请输入学号" value={studentId} onChange={(e) => setStudentId(e.target.value)} />
            <Input
              label="密码"
              placeholder="至少 4 位"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <Input
              label="确认密码"
              placeholder="再次输入密码"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
            <div className="flex flex-wrap gap-2">
              <Button onClick={submit} className="flex-1" disabled={submitting}>
                完成注册
              </Button>
              <Button variant="ghost" onClick={() => navigate(ROUTES.login)} className="flex-1" disabled={submitting}>
                返回登录
              </Button>
            </div>
          </div>
        </Card>
      </PageShell>
      <Toast items={toasts} />
    </AuthShell>
  )
}

