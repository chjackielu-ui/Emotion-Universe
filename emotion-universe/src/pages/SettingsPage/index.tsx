import { PageTitle } from '../../components/common'
import { useEffect, useState } from 'react'
import { Button, Card, Modal, PageShell, Tag, Toast, type ToastItem } from '../../components/ui'
import { buildExportBundle, clearAllLocalData, downloadJson } from '../../services/export/exportData'
import { useAppStore, useCompanionStore, useUserStore } from '../../store'
import { apiFetch } from '../../services/api/client'

export function SettingsPage() {
  const settings = useAppStore((state) => state.settings)
  const loadSettings = useAppStore((state) => state.loadFromServer)
  const toggleReducedMotion = useAppStore((state) => state.toggleReducedMotion)
  const toggleBackgroundEffects = useAppStore((state) => state.toggleBackgroundEffects)
  const setTheme = useAppStore((state) => state.setTheme)
  const setColorScheme = useAppStore((state) => state.setColorScheme)
  const novaVisible = useCompanionStore((s) => s.visible)
  const loadNova = useCompanionStore((s) => s.loadFromServer)
  const toggleNova = useCompanionStore((s) => s.toggleVisible)
  const logout = useUserStore((s) => s.logout)

  const [confirmClear, setConfirmClear] = useState(false)
  const [toasts, setToasts] = useState<ToastItem[]>([])
  const [clearing, setClearing] = useState(false)

  useEffect(() => {
    void loadSettings()
    void loadNova()
  }, [loadNova, loadSettings])

  const pushToast = (message: string, tone: ToastItem['tone']) => {
    const id = crypto.randomUUID()
    setToasts((cur) => [...cur, { id, message, tone }])
    window.setTimeout(() => setToasts((cur) => cur.filter((t) => t.id !== id)), 2200)
  }

  return (
    <PageShell>
      <PageTitle title="设置" description="管理主题、动效偏好和本地数据策略。" />
      <Card title="外观与体验" className="space-y-4">
        <div className="space-y-3">
          <div>
            <p className="text-sm font-medium text-[color:var(--text-primary)]">主题皮肤</p>
            <p className="eu-caption">cosmos / aurora 将影响全局色调、光效和动效风格。</p>
          </div>
          <div className="grid gap-2 md:grid-cols-2">
            <button
              type="button"
              onClick={() => setTheme('cosmos')}
              className={`group rounded-[14px] border p-3 text-left transition duration-200 ${
                settings.theme === 'cosmos'
                  ? 'border-[var(--border-color)] bg-[var(--surface-overlay)] shadow-[0_0_28px_var(--glow-color)]'
                  : 'border-[var(--border-color)] bg-[var(--bg-elevated)] hover:scale-[1.015]'
              }`}
            >
              <div className="mb-2 flex items-center justify-between">
                <p className="text-sm font-semibold text-[color:var(--text-primary)]">Cosmos</p>
                {settings.theme === 'cosmos' ? <Tag tone="success">已选中</Tag> : null}
              </div>
              <div className="h-9 rounded-[10px] bg-[linear-gradient(120deg,#1d2558_0%,#222c61_45%,#31215d_100%)]" />
            </button>

            <button
              type="button"
              onClick={() => setTheme('aurora')}
              className={`group rounded-[14px] border p-3 text-left transition duration-200 ${
                settings.theme === 'aurora'
                  ? 'border-[var(--border-color)] bg-[var(--surface-overlay)] shadow-[0_0_30px_var(--glow-color)]'
                  : 'border-[var(--border-color)] bg-[var(--bg-elevated)] hover:scale-[1.015]'
              }`}
            >
              <div className="mb-2 flex items-center justify-between">
                <p className="text-sm font-semibold text-[color:var(--text-primary)]">Aurora</p>
                {settings.theme === 'aurora' ? <Tag tone="success">已选中</Tag> : null}
              </div>
              <div className="h-9 rounded-[10px] bg-[linear-gradient(120deg,#153944_0%,#1c4d68_46%,#402f66_100%)]" />
            </button>
          </div>
          <div className="flex items-center gap-2">
            <Tag>{settings.theme}</Tag>
            <p className="eu-caption">切换立即全站生效</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-sm font-medium text-[color:var(--text-primary)]">明暗模式</p>
            <p className="eu-caption">切换后将真实生效（CSS Tokens）。</p>
          </div>
          <div className="flex gap-2">
            {(['light', 'dark'] as const).map((scheme) => {
              const active = settings.colorScheme === scheme
              return (
                <button
                  key={scheme}
                  type="button"
                  onClick={() => setColorScheme(scheme)}
                  className={`rounded-[12px] border px-4 py-2 text-sm font-medium transition ${
                    active
                      ? 'border-[var(--border-color)] bg-[var(--surface-overlay)] text-[color:var(--text-primary)] shadow-[0_0_18px_var(--glow-color)]'
                      : 'border-[var(--border-color)] bg-[var(--bg-elevated)] text-[color:var(--text-secondary)] hover:scale-[1.02]'
                  }`}
                >
                  {scheme === 'light' ? 'Light' : 'Dark'}
                </button>
              )
            })}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-[color:var(--text-primary)]">减少动效</p>
            <p className="eu-caption">降低漂浮/循环动效的存在感。</p>
          </div>
          <Button size="sm" variant="ghost" onClick={toggleReducedMotion}>
            {settings.reducedMotion ? '已开启' : '未开启'}
          </Button>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-[color:var(--text-primary)]">背景效果</p>
            <p className="eu-caption">关闭后背景会更安静，适合专注/晚安。</p>
          </div>
          <Button size="sm" variant="ghost" onClick={toggleBackgroundEffects}>
            {settings.backgroundEffects ? '已开启' : '已关闭'}
          </Button>
        </div>
      </Card>

      <Card title="Nova 陪伴" className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-[color:var(--text-primary)]">显示 Nova</p>
            <p className="eu-caption">在关键页面提供轻量陪伴提示。</p>
          </div>
          <Button size="sm" variant="ghost" onClick={toggleNova}>
            {novaVisible ? '已显示' : '已隐藏'}
          </Button>
        </div>
      </Card>

      <Card title="数据管理" className="space-y-3">
        <p className="eu-caption">导出包含：emotionEntries / habitsRecords / tasksByDate / appSettings。</p>
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            onClick={async () => {
              const bundle = await buildExportBundle()
              downloadJson(`emotion-universe-export-${new Date().toISOString().slice(0, 10)}.json`, bundle)
              pushToast('数据已导出为 JSON', 'success')
            }}
          >
            导出数据
          </Button>
          <Button size="sm" variant="secondary" onClick={() => setConfirmClear(true)}>
            清空云端数据
          </Button>
        </div>
      </Card>

      <Modal open={confirmClear} title="清空本地数据" onClose={() => setConfirmClear(false)}>
        <div className="space-y-4">
          <p className="eu-body">将清空你在服务器中的情绪记录、习惯打卡、任务与草稿。该操作不可恢复，建议先导出数据。</p>
          <div className="flex gap-2">
            <Button
              disabled={clearing}
              onClick={async () => {
                if (clearing) return
                setClearing(true)
                try {
                  await apiFetch<boolean>('/api/export/data/reset', { method: 'DELETE', body: JSON.stringify({ confirmText: 'RESET' }) })
                  clearAllLocalData()
                  await logout()
                  pushToast('云端数据已清空，请重新登录', 'info')
                  window.setTimeout(() => window.location.reload(), 700)
                } finally {
                  setClearing(false)
                }
              }}
            >
              {clearing ? '正在清空…' : '确认清空'}
            </Button>
            <Button variant="ghost" onClick={() => setConfirmClear(false)}>
              取消
            </Button>
          </div>
        </div>
      </Modal>

      <Toast items={toasts} />
    </PageShell>
  )
}
