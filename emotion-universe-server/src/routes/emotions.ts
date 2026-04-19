import { Router } from 'express'
import { authRequired } from '../middleware/authRequired'
import { pool, type Rows } from '../lib/mysql'
import { fail, ok } from '../lib/response'
import crypto from 'crypto'

export const emotionsRouter = Router()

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

function parseDraftTags(value: unknown): string[] {
  if (!value) return []
  if (Array.isArray(value)) return value.map((t) => String(t).trim()).filter(Boolean)
  const text = typeof value === 'string' ? value : String(value)
  if (!text.trim()) return []
  try {
    const parsed = JSON.parse(text) as unknown
    if (Array.isArray(parsed)) {
      return parsed.map((t) => String(t).trim()).filter(Boolean)
    }
  } catch {
    // fallback to legacy csv format
  }
  return parseTagsCsv(text)
}

emotionsRouter.get('/', authRequired, async (req, res) => {
  try {
    const userId = req.userId!
    const range = String(req.query.range ?? '').trim() // 7d | 30d | all

    const whereRange =
      range === '7d'
        ? 'AND e.created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)'
        : range === '30d'
          ? 'AND e.created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)'
          : ''

    const [rows] = await pool.query<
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
      ${whereRange}
      GROUP BY e.id
      ORDER BY e.created_at DESC
      `,
      [userId],
    )

    const data = rows.map((r) => ({
      id: r.id,
      createdAt: r.created_at.toISOString(),
      emotion: r.emotion,
      intensity: r.intensity,
      category: r.category,
      note: r.note,
      summary: r.summary,
      tags: parseTagsCsv(r.tagsCsv),
    }))

    res.json(ok(data))
  } catch (e) {
    // eslint-disable-next-line no-console
    console.error('[api/emotions] failed', e)
    res.status(500).json(fail(5000, e instanceof Error ? e.message : 'unknown error'))
  }
})

emotionsRouter.post('/', authRequired, async (req, res) => {
  const userId = req.userId!
  const emotion = String(req.body?.emotion ?? '').trim()
  const intensity = Number(req.body?.intensity ?? 50)
  const category = String(req.body?.category ?? '').trim()
  const note = String(req.body?.note ?? '')
  const summary = String(req.body?.summary ?? note).slice(0, 255)
  const tags = Array.isArray(req.body?.tags) ? (req.body.tags as unknown[]).map((t) => String(t).trim()).filter(Boolean) : []

  if (!emotion) return res.status(400).json(fail(4001, 'emotion 不能为空'))
  if (!category) return res.status(400).json(fail(4001, 'category 不能为空'))
  if (!Number.isFinite(intensity) || intensity < 0 || intensity > 100) return res.status(400).json(fail(4001, 'intensity 必须为 0-100'))

  const id = crypto.randomUUID()
  const createdAt = new Date()

  const conn = await pool.getConnection()
  try {
    await conn.beginTransaction()
    await conn.query(
      `INSERT INTO emotion_entries (id, user_id, emotion, intensity, category, note, summary, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [id, userId, emotion, intensity, category, note, summary, createdAt, createdAt],
    )

    for (const tag of tags) {
      // ensure tag exists
      await conn.query(`INSERT IGNORE INTO emotion_tags (user_id, tag, created_at) VALUES (?, ?, NOW())`, [userId, tag])
      const [tagRows] = await conn.query<Rows<{ id: number }>>(
        `SELECT id FROM emotion_tags WHERE user_id = ? AND tag = ? LIMIT 1`,
        [userId, tag],
      )
      const tagId = tagRows[0]?.id
      if (tagId) {
        await conn.query(`INSERT IGNORE INTO emotion_entry_tags (entry_id, tag_id) VALUES (?, ?)`, [id, tagId])
      }
    }

    await conn.commit()
  } catch (e) {
    await conn.rollback()
    throw e
  } finally {
    conn.release()
  }

  res.json(
    ok({
      id,
      createdAt: createdAt.toISOString(),
      emotion,
      intensity,
      category,
      note,
      summary,
      tags,
    }),
  )
})

emotionsRouter.get('/draft', authRequired, async (req, res) => {
  try {
    const userId = req.userId!
    const [rows] = await pool.query<
      Rows<{
        emotion: string | null
        intensity: number
        category: string | null
        note: string | null
        tags_json: string | null
      }>
    >(
      `SELECT emotion, intensity, category, note, tags_json FROM emotion_drafts WHERE user_id = ? LIMIT 1`,
      [userId],
    )
    const row = rows[0]
    if (!row) {
      return res.json(
        ok({
          emotion: null,
          intensity: 50,
          category: null,
          note: '',
          tags: [],
        }),
      )
    }
    return res.json(
      ok({
        emotion: row.emotion,
        intensity: row.intensity ?? 50,
        category: row.category,
        note: row.note ?? '',
        tags: parseDraftTags(row.tags_json),
      }),
    )
  } catch (e) {
    // eslint-disable-next-line no-console
    console.error('[api/emotions/draft] failed', e)
    return res.status(500).json(fail(5000, e instanceof Error ? e.message : 'unknown error'))
  }
})

emotionsRouter.put('/draft', authRequired, async (req, res) => {
  const userId = req.userId!
  const emotion = req.body?.emotion === null ? null : String(req.body?.emotion ?? '').trim() || null
  const intensity = Number(req.body?.intensity ?? 50)
  const category = req.body?.category === null ? null : String(req.body?.category ?? '').trim() || null
  const note = String(req.body?.note ?? '')
  const tags = Array.isArray(req.body?.tags) ? (req.body.tags as unknown[]).map((t) => String(t).trim()).filter(Boolean) : []

  if (!Number.isFinite(intensity) || intensity < 0 || intensity > 100) return res.status(400).json(fail(4001, 'intensity 必须为 0-100'))

  await pool.query(
    `
    INSERT INTO emotion_drafts (user_id, emotion, intensity, category, note, tags_json, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, NOW())
    ON DUPLICATE KEY UPDATE
      emotion = VALUES(emotion),
      intensity = VALUES(intensity),
      category = VALUES(category),
      note = VALUES(note),
      tags_json = VALUES(tags_json),
      updated_at = NOW()
    `,
    [userId, emotion, intensity, category, note, JSON.stringify(tags)],
  )

  return res.json(ok(true))
})

