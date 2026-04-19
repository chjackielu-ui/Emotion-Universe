/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useMemo, useState } from 'react'
import { Button, Input, Modal, TextArea, Tag } from '../../../components/ui'
import { PRIORITY_META } from '../../../modules/tasks/constants'
import type { TaskItem, TaskPriority } from '../../../modules/tasks/types'
import { createTask } from '../../../modules/tasks/utils'

interface TaskEditorModalProps {
  open: boolean
  initial?: TaskItem | null
  onClose: () => void
  onSubmit: (task: TaskItem) => void
}

export function TaskEditorModal({ open, initial, onClose, onSubmit }: TaskEditorModalProps) {
  const isEdit = Boolean(initial)
  const [title, setTitle] = useState('')
  const [note, setNote] = useState('')
  const [priority, setPriority] = useState<TaskPriority>('medium')
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!open) return
    setTitle(initial?.title ?? '')
    setNote(initial?.note ?? '')
    setPriority(initial?.priority ?? 'medium')
    setError(null)
  }, [open, initial])

  const titleTrimmed = useMemo(() => title.trim(), [title])

  const submit = () => {
    if (!titleTrimmed) {
      setError('任务标题不能为空。')
      return
    }
    if (isEdit && initial) {
      onSubmit({ ...initial, title: titleTrimmed, note: note.trim() ? note.trim() : undefined, priority })
    } else {
      onSubmit(createTask({ title: titleTrimmed, note, priority }))
    }
    onClose()
  }

  return (
    <Modal open={open} title={isEdit ? '编辑任务' : '新建任务'} onClose={onClose}>
      <div className="space-y-4">
        <Input label="任务标题" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="把事情拆成 3 个小步骤会更好开始" />
        <TextArea label="备注（可选）" value={note} onChange={(e) => setNote(e.target.value)} placeholder="写下你希望怎么做会更轻松…" />

        <div className="space-y-2">
          <p className="text-sm font-medium text-[color:var(--text-secondary)]">优先级</p>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(PRIORITY_META) as TaskPriority[]).map((key) => {
              const active = priority === key
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setPriority(key)}
                  className={`rounded-full border px-3 py-1 text-xs transition ${
                    active ? 'border-indigo-300/60 bg-indigo-500/25 text-[color:var(--text-primary)]' : 'border-white/15 text-[color:var(--text-secondary)] hover:border-white/30'
                  }`}
                >
                  {PRIORITY_META[key].label}
                </button>
              )
            })}
          </div>
          <Tag className={PRIORITY_META[priority].toneClass}>{PRIORITY_META[priority].label} 优先</Tag>
        </div>

        {error ? <p className="text-xs text-amber-200">{error}</p> : null}

        <div className="flex gap-2">
          <Button onClick={submit}>{isEdit ? '保存修改' : '创建任务'}</Button>
          <Button variant="ghost" onClick={onClose}>
            取消
          </Button>
        </div>
      </div>
    </Modal>
  )
}

