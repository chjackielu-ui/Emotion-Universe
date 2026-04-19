import { Router } from 'express'
import { authRequired } from '../middleware/authRequired'
import { pool, type Rows } from '../lib/mysql'
import { ok } from '../lib/response'

export const settingsRouter = Router()

settingsRouter.get('/', authRequired, async (req, res) => {
  const userId = req.userId!
  const [rows] = await pool.query<
    Rows<{
      theme: string
      color_scheme: string
      reduced_motion: number
      background_effects: number
      companion_visible: number
    }>
  >(
    `SELECT theme, color_scheme, reduced_motion, background_effects, companion_visible
     FROM user_settings
     WHERE user_id = ? LIMIT 1`,
    [userId],
  )
  const row = rows[0]
  if (!row) {
    return res.json(
      ok({
        reducedMotion: false,
        theme: 'cosmos',
        backgroundEffects: true,
        colorScheme: 'dark',
        companionVisible: true,
      }),
    )
  }
  return res.json(
    ok({
      reducedMotion: Boolean(row.reduced_motion),
      theme: row.theme,
      backgroundEffects: Boolean(row.background_effects),
      colorScheme: row.color_scheme,
      companionVisible: Boolean(row.companion_visible),
    }),
  )
})

settingsRouter.put('/', authRequired, async (req, res) => {
  const userId = req.userId!
  const [existingRows] = await pool.query<
    Rows<{
      theme: string
      color_scheme: string
      reduced_motion: number
      background_effects: number
      companion_visible: number
    }>
  >(
    `SELECT theme, color_scheme, reduced_motion, background_effects, companion_visible
     FROM user_settings
     WHERE user_id = ? LIMIT 1`,
    [userId],
  )
  const existing = existingRows[0] ?? {
    theme: 'cosmos',
    color_scheme: 'dark',
    reduced_motion: 0,
    background_effects: 1,
    companion_visible: 1,
  }

  const reducedMotion =
    typeof req.body?.reducedMotion === 'boolean' ? req.body.reducedMotion : Boolean(existing.reduced_motion)
  const theme = typeof req.body?.theme === 'string' ? req.body.theme : existing.theme
  const backgroundEffects =
    typeof req.body?.backgroundEffects === 'boolean' ? req.body.backgroundEffects : Boolean(existing.background_effects)
  const colorScheme = typeof req.body?.colorScheme === 'string' ? req.body.colorScheme : existing.color_scheme
  const companionVisible =
    typeof req.body?.companionVisible === 'boolean' ? req.body.companionVisible : Boolean(existing.companion_visible)

  await pool.query(
    `
    INSERT INTO user_settings (user_id, theme, color_scheme, reduced_motion, background_effects, companion_visible, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, NOW())
    ON DUPLICATE KEY UPDATE
      theme = VALUES(theme),
      color_scheme = VALUES(color_scheme),
      reduced_motion = VALUES(reduced_motion),
      background_effects = VALUES(background_effects),
      companion_visible = VALUES(companion_visible),
      updated_at = NOW()
    `,
    [userId, theme, colorScheme, reducedMotion ? 1 : 0, backgroundEffects ? 1 : 0, companionVisible ? 1 : 0],
  )

  res.json(ok(true))
})

