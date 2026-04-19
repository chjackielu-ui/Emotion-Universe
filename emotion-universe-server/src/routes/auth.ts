import { Router } from 'express'
import bcrypt from 'bcryptjs'
import crypto from 'crypto'
import { fail, ok } from '../lib/response'
import { signAccessToken } from '../lib/auth'
import { pool, type Rows } from '../lib/mysql'

function createAvatar(studentId: string) {
  const seed = studentId.slice(-2) || 'N'
  return `Nova-${seed}`
}

export const authRouter = Router()

authRouter.post('/register', async (req, res) => {
  const studentId = String(req.body?.studentId ?? '').trim()
  const name = String(req.body?.name ?? '').trim() || `同学${studentId.slice(-2) || ''}`.trim() || '同学'
  const password = String(req.body?.password ?? '')
  const confirmPassword = String(req.body?.confirmPassword ?? '')

  if (!studentId) return res.status(400).json(fail(4001, '学号不能为空'))
  if (!password.trim()) return res.status(400).json(fail(4002, '密码不能为空'))
  if (password.trim().length < 4) return res.status(400).json(fail(4003, '密码至少 4 位'))
  if (password !== confirmPassword) return res.status(400).json(fail(4004, '两次密码不一致'))

  const [rows] = await pool.query<Rows<{ id: string }>>('SELECT id FROM users WHERE student_id = ?', [studentId])
  if (rows.length > 0) return res.status(409).json(fail(4091, '该学号已注册'))

  const id = crypto.randomUUID()
  const passwordHash = await bcrypt.hash(password, 10)
  const avatar = createAvatar(studentId)
  await pool.query(
    `INSERT INTO users (id, name, student_id, password_hash, avatar, status, last_login_at, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, 'active', NOW(), NOW(), NOW())`,
    [id, name, studentId, passwordHash, avatar],
  )

  const [userRows] = await pool.query<Rows<{ id: string; student_id: string; name: string; avatar: string; created_at: Date }>>(
    'SELECT id, student_id, name, avatar, created_at FROM users WHERE id = ?',
    [id],
  )
  const user = userRows[0]
  if (!user) return res.status(500).json(fail(5002, '创建用户失败'))

  const accessToken = signAccessToken({ userId: user.id })
  const refreshToken = accessToken

  return res.json(
    ok(
      {
        accessToken,
        refreshToken,
        user: {
          id: user.id,
          studentId: user.student_id,
          name: user.name,
          avatar: user.avatar,
          createdAt: user.created_at.toISOString(),
        },
      },
      'register success',
    ),
  )
})

authRouter.post('/login', async (req, res) => {
  const studentId = String(req.body?.studentId ?? '').trim()
  const password = String(req.body?.password ?? '')
  if (!studentId) return res.status(400).json(fail(4001, '学号不能为空'))
  if (!password.trim()) return res.status(400).json(fail(4002, '密码不能为空'))

  const [userRows] = await pool.query<
    Rows<{ id: string; student_id: string; name: string; avatar: string; password_hash: string; created_at: Date }>
  >('SELECT id, student_id, name, avatar, password_hash, created_at FROM users WHERE student_id = ? LIMIT 1', [studentId])
  const user = userRows[0]
  if (!user) return res.status(401).json(fail(4012, '学号或密码错误'))

  const stored = user.password_hash || ''
  const okPwd = stored.startsWith('$2') ? await bcrypt.compare(password, stored) : password === stored
  if (!okPwd) return res.status(401).json(fail(4012, '学号或密码错误'))

  await pool.query('UPDATE users SET last_login_at = NOW(), updated_at = NOW() WHERE id = ?', [user.id])

  const accessToken = signAccessToken({ userId: user.id })
  const refreshToken = accessToken

  return res.json(
    ok(
      {
        accessToken,
        refreshToken,
        user: {
          id: user.id,
          studentId: user.student_id,
          name: user.name,
          avatar: user.avatar,
          createdAt: user.created_at.toISOString(),
        },
      },
      'login success',
    ),
  )
})

authRouter.post('/forgot-password', async (req, res) => {
  const studentId = String(req.body?.studentId ?? '').trim()
  if (!studentId) return res.status(400).json(fail(4001, '学号不能为空'))

  const [userRows] = await pool.query<Rows<{ id: string }>>('SELECT id FROM users WHERE student_id = ? LIMIT 1', [studentId])
  const user = userRows[0]
  if (!user) return res.json(ok({ studentId }, 'reset hint sent'))

  const token = crypto.randomBytes(16).toString('hex')
  const expiresAt = new Date(Date.now() + 15 * 60 * 1000)
  await pool.query(
    `INSERT INTO auth_tokens (user_id, token, token_type, expires_at, used_at, created_at)
     VALUES (?, ?, 'reset', ?, NULL, NOW())`,
    [user.id, token, expiresAt],
  )

  return res.json(ok({ studentId, resetToken: token }, 'reset hint sent'))
})

authRouter.post('/reset-password', async (req, res) => {
  const studentId = String(req.body?.studentId ?? '').trim()
  const resetToken = String(req.body?.resetToken ?? '').trim()
  const newPassword = String(req.body?.newPassword ?? '')
  const confirmPassword = String(req.body?.confirmPassword ?? '')

  if (!studentId) return res.status(400).json(fail(4001, '学号不能为空'))
  if (!resetToken) return res.status(400).json(fail(4005, '重置码不能为空'))
  if (!newPassword.trim()) return res.status(400).json(fail(4002, '密码不能为空'))
  if (newPassword.trim().length < 4) return res.status(400).json(fail(4003, '密码至少 4 位'))
  if (newPassword !== confirmPassword) return res.status(400).json(fail(4004, '两次密码不一致'))

  const [userRows] = await pool.query<Rows<{ id: string }>>('SELECT id FROM users WHERE student_id = ? LIMIT 1', [studentId])
  const user = userRows[0]
  if (!user) return res.status(404).json(fail(4041, '用户不存在'))

  const [tokenRows] = await pool.query<Rows<{ id: number; user_id: string; expires_at: Date; used_at: Date | null }>>(
    `SELECT id, user_id, expires_at, used_at
     FROM auth_tokens
     WHERE token = ? AND token_type = 'reset'
     LIMIT 1`,
    [resetToken],
  )
  const tokenRow = tokenRows[0]
  if (!tokenRow || tokenRow.user_id !== user.id) return res.status(400).json(fail(4006, '重置码无效'))
  if (tokenRow.used_at) return res.status(400).json(fail(4007, '重置码已使用'))
  if (new Date(tokenRow.expires_at).getTime() < Date.now()) return res.status(400).json(fail(4008, '重置码已过期'))

  const passwordHash = await bcrypt.hash(newPassword, 10)
  await pool.query('UPDATE users SET password_hash = ?, updated_at = NOW() WHERE id = ?', [passwordHash, user.id])
  await pool.query('UPDATE auth_tokens SET used_at = NOW() WHERE id = ?', [tokenRow.id])

  return res.json(ok(true, 'password reset success'))
})

