import { Router } from 'express'
import { authRequired } from '../middleware/authRequired'
import { pool, type Rows } from '../lib/mysql'
import { ok } from '../lib/response'

export const exportRouter = Router()

function parseTagsCsv(value: unknown): string[] {
  if (!value) return []
  const text = typeof value === 'string' ? value : String(value)
  if (!text.trim()) return []
  return text
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean)
    .filter((t) => t !== 'null')
}

exportRouter.get('/', authRequired, async (req, res) => {
  const userId = req.userId!

  const [settingsRows] = await pool.query<
    Rows<{
      theme: string
      color_scheme: string
      reduced_motion: number
      background_effects: number
      companion_visible: number
    }>
  >(
    `SELECT theme, color_scheme, reduced_motion, background_effects, companion_visible
     FROM user_settings WHERE user_id = ? LIMIT 1`,
    [userId],
  )
  const s = settingsRows[0] ?? {
    theme: 'cosmos',
    color_scheme: 'dark',
    reduced_motion: 0,
    background_effects: 1,
    companion_visible: 1,
  }

  const [emotionRows] = await pool.query<
    Rows<{
      id: string
      created_at: Date
      emotion: string
      intensity: number
      category: string
      note: string
      summary: string
      tagsCsv: string | null
    }>
  >(
    `
    SELECT
      e.id,
      e.created_at,
      e.emotion,
      e.intensity,
      e.category,
      e.note,
      e.summary,
      GROUP_CONCAT(t.tag) AS tagsCsv
    FROM emotion_entries e
    LEFT JOIN emotion_entry_tags et ON et.entry_id = e.id
    LEFT JOIN emotion_tags t ON t.id = et.tag_id
    WHERE e.user_id = ?
    GROUP BY e.id
    ORDER BY e.created_at DESC
    `,
    [userId],
  )

  const emotionEntries = emotionRows.map((r) => ({
    id: r.id,
    createdAt: r.created_at.toISOString(),
    emotion: r.emotion,
    intensity: r.intensity,
    category: r.category,
    note: r.note,
    summary: r.summary,
    tags: parseTagsCsv(r.tagsCsv),
  }))

  const [habitRows] = await pool.query<Rows<{ habit_id: string; date_key: Date; completed: number }>>(
    `SELECT habit_id, date_key, completed FROM habit_checkins WHERE user_id = ?`,
    [userId],
  )
  const habitsRecords: Record<string, Record<string, boolean>> = {}
  for (const r of habitRows) {
    const dateKey = new Date(r.date_key).toISOString().slice(0, 10)
    const cur = habitsRecords[r.habit_id] ?? {}
    cur[dateKey] = Boolean(r.completed)
    habitsRecords[r.habit_id] = cur
  }

  const [taskRows] = await pool.query<
    Rows<{
      id: string
      date_key: Date
      created_at: Date
      title: string
      note: string | null
      priority: string
      completed: number
      completed_at: Date | null
    }>
  >(
    `SELECT id, date_key, created_at, title, note, priority, completed, completed_at
     FROM tasks WHERE user_id = ?
     ORDER BY created_at DESC`,
    [userId],
  )
  const tasksByDate: Record<string, any[]> = {}
  for (const t of taskRows) {
    const dateKey = new Date(t.date_key).toISOString().slice(0, 10)
    const list = tasksByDate[dateKey] ?? []
    list.push({
      id: t.id,
      createdAt: t.created_at.toISOString(),
      title: t.title,
      note: t.note ?? '',
      priority: t.priority,
      completed: Boolean(t.completed),
      completedAt: t.completed_at ? t.completed_at.toISOString() : undefined,
    })
    tasksByDate[dateKey] = list
  }

  res.json(
    ok({
      exportedAt: new Date().toISOString(),
      appSettings: {
        reducedMotion: Boolean(s.reduced_motion),
        theme: s.theme,
        backgroundEffects: Boolean(s.background_effects),
        colorScheme: s.color_scheme,
      },
      emotionEntries,
      habitsRecords,
      tasksByDate,
    }),
  )
})

exportRouter.delete('/data/reset', authRequired, async (req, res) => {
  const userId = req.userId!
  const confirmText = String(req.body?.confirmText ?? '')
  if (confirmText !== 'RESET') {
    return res.status(400).json({ code: 4001, message: 'confirmText 必须为 RESET', data: null })
  }

  const conn = await pool.getConnection()
  try {
    await conn.beginTransaction()
    await conn.query(
      `DELETE FROM emotion_entry_tags WHERE entry_id IN (SELECT id FROM emotion_entries WHERE user_id = ?)`,
      [userId],
    )
    await conn.query(`DELETE FROM emotion_entries WHERE user_id = ?`, [userId])
    await conn.query(`DELETE FROM emotion_tags WHERE user_id = ?`, [userId])
    await conn.query(`DELETE FROM emotion_drafts WHERE user_id = ?`, [userId])
    await conn.query(`DELETE FROM tasks WHERE user_id = ?`, [userId])
    await conn.query(`DELETE FROM habit_checkins WHERE user_id = ?`, [userId])
    await conn.commit()
  } catch (e) {
    await conn.rollback()
    throw e
  } finally {
    conn.release()
  }

  res.json(ok(true))
})

