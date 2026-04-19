import { motion } from 'framer-motion'
import { Button, Tag } from '../../../components/ui'
import { PRIORITY_META } from '../../../modules/tasks/constants'
import type { TaskItem } from '../../../modules/tasks/types'

interface TaskListProps {
  tasks: TaskItem[]
  onToggleComplete: (taskId: string) => void
  onEdit: (task: TaskItem) => void
  onDelete: (taskId: string) => void
}

export function TaskList({ tasks, onToggleComplete, onEdit, onDelete }: TaskListProps) {
  return (
    <div className="space-y-2">
      {tasks.map((task, index) => {
        const priority = PRIORITY_META[task.priority]
        return (
          <motion.div
            key={task.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.02 }}
            className={`eu-glass group relative overflow-hidden rounded-[16px] p-4 ${
              task.completed ? 'opacity-80' : ''
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onToggleComplete(task.id)}
                    className={`h-5 w-5 rounded border transition ${
                      task.completed
                        ? 'border-emerald-300/60 bg-emerald-500/25 shadow-[0_0_18px_rgba(16,185,129,0.35)]'
                        : 'border-white/20 bg-white/[0.04] hover:border-white/35'
                    }`}
                    aria-label={task.completed ? '标记为未完成' : '标记为完成'}
                  />
                  <p className={`text-sm font-medium ${task.completed ? 'text-slate-200 line-through' : 'text-[color:var(--text-primary)]'}`}>
                    {task.title}
                  </p>
                  <Tag className={priority.toneClass}>{priority.label}</Tag>
                </div>
                {task.note ? <p className="text-sm text-[color:var(--text-secondary)]">{task.note}</p> : null}
              </div>

              <div className="flex gap-2 opacity-0 transition group-hover:opacity-100">
                <Button size="sm" variant="ghost" onClick={() => onEdit(task)}>
                  编辑
                </Button>
                <Button size="sm" variant="ghost" onClick={() => onDelete(task.id)}>
                  删除
                </Button>
              </div>
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}

