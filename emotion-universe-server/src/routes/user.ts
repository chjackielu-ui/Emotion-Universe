import { Router } from 'express'
import { ok } from '../lib/response'
import { authRequired } from '../middleware/authRequired'
import { pool, type Rows } from '../lib/mysql'

export const userRouter = Router()

userRouter.get('/profile', authRequired, async (req, res) => {
  const userId = req.userId!
  const [rows] = await pool.query<Rows<{ id: string; student_id: string; name: string; avatar: string; created_at: Date }>>(
    'SELECT id, student_id, name, avatar, created_at FROM users WHERE id = ? LIMIT 1',
    [userId],
  )
  const user = rows[0]

  if (!user) {
    return res.status(404).json({ code: 4041, message: '用户不存在', data: null })
  }

  return res.json(
    ok({
      id: user.id,
      studentId: user.student_id,
      name: user.name,
      avatar: user.avatar,
      createdAt: user.created_at.toISOString(),
      passwordStatus: 'set' as const,
    }),
  )
})

