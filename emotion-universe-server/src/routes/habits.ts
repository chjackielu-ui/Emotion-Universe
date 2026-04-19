import { Router } from 'express'
import { authRequired } from '../middleware/authRequired'
import { pool, type Rows } from '../lib/mysql'
import { fail, ok } from '../lib/response'

export const habitsRouter = Router()

habitsRouter.get('/records', authRequired, async (req, res) => {
  const userId = req.userId!
  const [rows] = await pool.query<Rows<{ habit_id: string; date_key: Date; completed: number }>>(
    `SELECT habit_id, date_key, completed FROM habit_checkins WHERE user_id = ?`,
    [userId],
  )

  const map: Record<string, Record<string, boolean>> = {}
  for (const r of rows) {
    const dateKey = new Date(r.date_key).toISOString().slice(0, 10)
    const cur = map[r.habit_id] ?? {}
    cur[dateKey] = Boolean(r.completed)
    map[r.habit_id] = cur
  }

  res.json(ok(map))
})

habitsRouter.post('/toggle', authRequired, async (req, res) => {
  const userId = req.userId!
  const habitId = String(req.body?.habitId ?? '').trim()
  const dateKey = String(req.body?.dateKey ?? '').trim() // YYYY-MM-DD
  if (!habitId) return res.status(400).json(fail(4001, 'habitId 不能为空'))
  if (!dateKey) return res.status(400).json(fail(4001, 'dateKey 不能为空'))

  // read current
  const [rows] = await pool.query<Rows<{ completed: number }>>(
    `SELECT completed FROM habit_checkins WHERE user_id = ? AND habit_id = ? AND date_key = ? LIMIT 1`,
    [userId, habitId, dateKey],
  )
  const cur = rows[0]?.completed
  const nextCompleted = cur == null ? 1 : cur ? 0 : 1

  await pool.query(
    `
    INSERT INTO habit_checkins (user_id, habit_id, date_key, completed, created_at, updated_at)
    VALUES (?, ?, ?, ?, NOW(), NOW())
    ON DUPLICATE KEY UPDATE
      completed = VALUES(completed),
      updated_at = NOW()
    `,
    [userId, habitId, dateKey, nextCompleted],
  )

  res.json(ok({ habitId, dateKey, completed: Boolean(nextCompleted) }))
})

