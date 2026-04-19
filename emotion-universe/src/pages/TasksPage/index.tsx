import { PageTitle } from '../../components/common'
import { useEffect, useMemo, useState } from 'react'
import { Button, Card, EmptyState, Modal, PageShell, Tag, Toast, type ToastItem } from '../../components/ui'
import { CompanionAvatar } from '../../modules/companion'
import type { TaskItem } from '../../modules/tasks/types'
import { getRecommendedTasks, getTodayStats, pickCurrentEmotion } from '../../modules/tasks/utils'
import { useEmotionStore, useTasksStore, useTodayTasks } from '../../store'
import { PomodoroTimer, TaskEditorModal, TaskList } from './components'

export function TasksPage() {
  const { dateKey, tasks, loadForDate } = useTodayTasks()
  const addTask = useTasksStore((s) => s.addTask)
  const updateTask = useTasksStore((s) => s.updateTask)
  const deleteTask = useTasksStore((s) => s.deleteTask)
  const toggleComplete = useTasksStore((s) => s.toggleComplete)

  const draftEmotion = useEmotionStore((s) => s.draft.emotion)
  const lastEmotion = useEmotionStore((s) => s.entries[0]?.emotion ?? null)
  const currentEmotion = pickCurrentEmotion({ draftEmotion, lastEmotion })

  const [toasts, setToasts] = useState<ToastItem[]>([])
  const [editorOpen, setEditorOpen] = useState(false)
  const [editing, setEditing] = useState<TaskItem | null>(null)
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null)
  const [novaMessage, setNovaMessage] = useState<string | undefined>(undefined)

  useEffect(() => {
    void loadForDate(dateKey)
  }, [dateKey, loadForDate])

  const pushToast = (message: string, tone: ToastItem['tone']) => {
    const id = crypto.randomUUID()
    setToasts((cur) => [...cur, { id, message, tone }])
    window.setTimeout(() => setToasts((cur) => cur.filter((t) => t.id !== id)), 2200)
  }

  const stats = useMemo(() => getTodayStats(tasks), [tasks])
  const recommended = useMemo(() => getRecommendedTasks(currentEmotion), [currentEmotion])
  const completedHigh = useMemo(
    () => tasks.filter((t) => t.completed && t.priority === 'high').length,
    [tasks],
  )

  const onSubmitTask = (task: TaskItem) => {
    if (editing) {
      updateTask(dateKey, task)
      pushToast('任务已更新', 'info')
    } else {
      addTask(dateKey, { title: task.title, note: task.note, priority: task.priority })
      pushToast('任务已添加到今日列表', 'success')
    }
    setEditing(null)
  }

  const onToggleComplete = (taskId: string) => {
    const before = tasks.find((t) => t.id === taskId)
    toggleComplete(dateKey, taskId)
    const afterCompleted = !before?.completed
    if (afterCompleted) {
      pushToast('完成 +1', 'success')
      setNovaMessage('做得很好。把今天变得更可完成了一点。')
      window.setTimeout(() => setNovaMessage(undefined), 2600)
    }
  }

  return (
    <PageShell>
      <PageTitle title="任务陪伴" description="把情绪转成今天能完成的小行动，Nova 会在你完成时轻轻鼓励。" />

      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <Card className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div className="space-y-1">
              <h2 className="text-lg font-semibold text-[color:var(--text-primary)]">今日任务</h2>
              <p className="eu-caption">
                {stats.completed} / {stats.total} 已完成 · 高优先完成 {completedHigh} 项
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                size="sm"
                onClick={() => {
                  setEditing(null)
                  setEditorOpen(true)
                }}
              >
                新建任务
              </Button>
              <Tag>{dateKey}</Tag>
            </div>
          </div>

          {tasks.length === 0 ? (
            <EmptyState title="从今天的第一件小事开始" description="写下一个你愿意完成的小行动，Nova 会陪你一起推进。" />
          ) : (
            <TaskList
              tasks={tasks}
              onToggleComplete={onToggleComplete}
              onEdit={(task) => {
                setEditing(task)
                setEditorOpen(true)
              }}
              onDelete={(taskId) => setConfirmDelete(taskId)}
            />
          )}
        </Card>

        <div className="space-y-4">
          <Card className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold text-[color:var(--text-primary)]">Nova · 轻陪伴</h3>
              <CompanionAvatar mode="embedded" page="tasks" status="default" message={novaMessage} className="mr-20" />
            </div>
            <p className="eu-body">
              当前情绪参考：{currentEmotion ? currentEmotion : '未选择'}。推荐区会根据最近情绪/草稿情绪做轻量建议。
            </p>
          </Card>

          <Card className="space-y-3">
            <h3 className="text-base font-semibold text-[color:var(--text-primary)]">情绪驱动推荐任务</h3>
            <p className="eu-caption">规则推荐，不假装 AI。你可以一键加入今日任务。</p>
            <div className="space-y-2">
              {recommended.map((rec) => (
                <div key={rec.title} className="eu-glass flex items-start justify-between gap-3 rounded-[14px] p-3">
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-[color:var(--text-secondary)]">{rec.title}</p>
                    <p className="eu-caption">{rec.note}</p>
                  </div>
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => {
                      addTask(dateKey, { title: rec.title, note: rec.note, priority: rec.priority })
                      pushToast('已加入今日任务', 'success')
                    }}
                  >
                    加入
                  </Button>
                </div>
              ))}
            </div>
          </Card>

          <PomodoroTimer
            onFinish={() => {
              pushToast('专注完成一轮', 'success')
              setNovaMessage('这一轮专注完成了。你做得很稳。')
              window.setTimeout(() => setNovaMessage(undefined), 2600)
            }}
          />
        </div>
      </div>

      <TaskEditorModal
        open={editorOpen}
        initial={editing}
        onClose={() => setEditorOpen(false)}
        onSubmit={onSubmitTask}
      />

      <Modal open={Boolean(confirmDelete)} title="删除任务" onClose={() => setConfirmDelete(null)}>
        <div className="space-y-4">
          <p className="eu-body">确认删除这条任务吗？删除后无法恢复。</p>
          <div className="flex gap-2">
            <Button
              onClick={() => {
                if (confirmDelete) {
                  deleteTask(dateKey, confirmDelete)
                  pushToast('任务已删除', 'info')
                }
                setConfirmDelete(null)
              }}
            >
              确认删除
            </Button>
            <Button variant="ghost" onClick={() => setConfirmDelete(null)}>
              取消
            </Button>
          </div>
        </div>
      </Modal>

      <Toast items={toasts} />
    </PageShell>
  )
}
