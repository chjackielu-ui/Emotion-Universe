import { useNavigate } from 'react-router-dom'
import { Button, Card, Input, PageShell, Tag, Toast, type ToastItem } from '../../components/ui'
import { AuthShell } from '../../components/AuthShell'
import { ROUTES } from '../../constants/routes'
import { useUserStore } from '../../store'
import { useState } from 'react'

export function ForgotPasswordPage() {
  const navigate = useNavigate()
  const requestPasswordReset = useUserStore((s) => s.requestPasswordReset)
  const resetPassword = useUserStore((s) => s.resetPassword)
  const [studentId, setStudentId] = useState('')
  const [resetToken, setResetToken] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [stage, setStage] = useState<'request' | 'reset'>('request')
  const [toasts, setToasts] = useState<ToastItem[]>([])
  const [submitting, setSubmitting] = useState(false)

  const pushToast = (message: string, tone: ToastItem['tone']) => {
    const id = crypto.randomUUID()
    setToasts((cur) => [...cur, { id, message, tone }])
    window.setTimeout(() => setToasts((cur) => cur.filter((t) => t.id !== id)), 2200)
  }

  const submitRequest = async () => {
    if (submitting) return
    setSubmitting(true)
    const result = await requestPasswordReset(studentId)
    if (!result.ok) {
      pushToast(result.message ?? '发送失败', 'warning')
      setSubmitting(false)
      return
    }
    if (result.resetToken) {
      setResetToken(result.resetToken)
    }
    setStage('reset')
    pushToast('已发送重置提示，请完成重置', 'success')
    setSubmitting(false)
  }

  const submitReset = async () => {
    if (submitting) return
    setSubmitting(true)
    const result = await resetPassword({ studentId, resetToken, newPassword, confirmPassword })
    if (!result.ok) {
      pushToast(result.message ?? '重置失败', 'warning')
      setSubmitting(false)
      return
    }
    pushToast('密码已重置，请返回登录', 'success')
    window.setTimeout(() => navigate(ROUTES.login), 450)
  }

  return (
    <AuthShell>
      <PageShell className="space-y-4">
        <div className="text-center">
          <Tag>Emotion Universe</Tag>
          <h1 className="mt-3 text-3xl font-semibold text-[color:var(--text-primary)]">找回密码</h1>
          <p className="mt-2 eu-body">输入学号获取重置码，然后设置新密码。</p>
        </div>

        <Card className="relative space-y-4 overflow-hidden">
          <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(138,154,255,0.12),transparent_45%),radial-gradient(circle_at_85%_80%,rgba(92,224,210,0.10),transparent_45%)]" />
          <div className="relative z-10 space-y-4">
            <Input label="学号" placeholder="请输入学号" value={studentId} onChange={(e) => setStudentId(e.target.value)} />
            {stage === 'reset' ? (
              <>
                <Input label="重置码" placeholder="请输入重置码" value={resetToken} onChange={(e) => setResetToken(e.target.value)} />
                <Input
                  label="新密码"
                  placeholder="至少 4 位"
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
                <Input
                  label="确认新密码"
                  placeholder="再次输入新密码"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </>
            ) : null}
            <div className="flex flex-wrap gap-2">
              <Button
                onClick={stage === 'request' ? submitRequest : submitReset}
                className="flex-1"
                disabled={submitting}
              >
                {stage === 'request' ? '获取重置码' : '重置密码'}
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

