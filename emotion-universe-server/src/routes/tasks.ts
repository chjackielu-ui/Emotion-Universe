import { Router } from 'express'
import crypto from 'crypto'
import { authRequired } from '../middleware/authRequired'
import { pool, type Rows } from '../lib/mysql'
import { fail, ok } from '../lib/response'

export const tasksRouter = Router()

tasksRouter.get('/', authRequired, async (req, res) => {
  const userId = req.userId!
  const dateKey = String(req.query.dateKey ?? '').trim() // YYYY-MM-DD
  if (!dateKey) return res.status(400).json(fail(4001, 'dateKey 不能为空'))

  const [rows] = await pool.query<
    Rows<{
      id: string
      created_at: Date
      title: string
      note: string | null
      priority: string
      completed: number
      completed_at: Date | null
    }>
  >(
    `SELECT id, created_at, title, note, priority, completed, completed_at
     FROM tasks
     WHERE user_id = ? AND date_key = ?
     ORDER BY created_at DESC`,
    [userId, dateKey],
  )

  res.json(
    ok(
      rows.map((r) => ({
        id: r.id,
        createdAt: r.created_at.toISOString(),
        title: r.title,
        note: r.note ?? '',
        priority: r.priority,
        completed: Boolean(r.completed),
        completedAt: r.completed_at ? r.completed_at.toISOString() : undefined,
      })),
    ),
  )
})

tasksRouter.post('/', authRequired, async (req, res) => {
  const userId = req.userId!
  const dateKey = String(req.body?.dateKey ?? '').trim()
  const title = String(req.body?.title ?? '').trim()
  const note = req.body?.note == null ? null : String(req.body.note)
  const priority = String(req.body?.priority ?? 'medium').trim() || 'medium'
  if (!dateKey) return res.status(400).json(fail(4001, 'dateKey 不能为空'))
  if (!title) return res.status(400).json(fail(4001, 'title 不能为空'))

  const id = crypto.randomUUID()
  const now = new Date()
  await pool.query(
    `INSERT INTO tasks (id, user_id, date_key, title, note, priority, completed, completed_at, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, 0, NULL, ?, ?)`,
    [id, userId, dateKey, title, note, priority, now, now],
  )

  res.json(
    ok({
      id,
      createdAt: now.toISOString(),
      title,
      note: note ?? '',
      priority,
      completed: false,
    }),
  )
})

tasksRouter.put('/:id', authRequired, async (req, res) => {
  const userId = req.userId!
  const id = String(req.params.id)
  const title = String(req.body?.title ?? '').trim()
  const note = req.body?.note == null ? null : String(req.body.note)
  const priority = String(req.body?.priority ?? 'medium').trim() || 'medium'
  if (!title) return res.status(400).json(fail(4001, 'title 不能为空'))

  await pool.query(
    `UPDATE tasks SET title = ?, note = ?, priority = ?, updated_at = NOW()
     WHERE id = ? AND user_id = ?`,
    [title, note, priority, id, userId],
  )
  res.json(ok(true))
})

tasksRouter.post('/:id/toggle-complete', authRequired, async (req, res) => {
  const userId = req.userId!
  const id = String(req.params.id)

  const [rows] = await pool.query<Rows<{ completed: number }>>(
    `SELECT completed FROM tasks WHERE id = ? AND user_id = ? LIMIT 1`,
    [id, userId],
  )
  if (!rows[0]) return res.status(404).json(fail(4041, '任务不存在'))
  const nextCompleted = rows[0].completed ? 0 : 1

  await pool.query(
    `UPDATE tasks SET completed = ?, completed_at = IF(?, NOW(), NULL), updated_at = NOW()
     WHERE id = ? AND user_id = ?`,
    [nextCompleted, nextCompleted, id, userId],
  )

  res.json(
    ok({
      id,
      completed: Boolean(nextCompleted),
      completedAt: nextCompleted ? new Date().toISOString() : undefined,
    }),
  )
})

tasksRouter.delete('/:id', authRequired, async (req, res) => {
  const userId = req.userId!
  const id = String(req.params.id)
  await pool.query(`DELETE FROM tasks WHERE id = ? AND user_id = ?`, [id, userId])
  res.json(ok(true))
})

