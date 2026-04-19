import express from 'express'
import cors from 'cors'
import { authRouter } from './routes/auth'
import { userRouter } from './routes/user'
import { emotionsRouter } from './routes/emotions'
import { habitsRouter } from './routes/habits'
import { tasksRouter } from './routes/tasks'
import { settingsRouter } from './routes/settings'
import { exportRouter } from './routes/export'
import { ok } from './lib/response'
import { pingDb } from './lib/mysql'

const app = express()

app.use(cors({ origin: true, credentials: true }))
app.use(express.json({ limit: '1mb' }))

app.get('/api/health', async (_req, res) => {
  try {
    await pingDb()
    return res.json(ok(true))
  } catch {
    return res.status(500).json({ code: 5001, message: 'db not ready', data: false })
  }
})
app.use('/api/auth', authRouter)
app.use('/api/user', userRouter)
app.use('/api/emotions', emotionsRouter)
app.use('/api/habits', habitsRouter)
app.use('/api/tasks', tasksRouter)
app.use('/api/settings', settingsRouter)
app.use('/api/export', exportRouter)

const port = Number(process.env.PORT || 8787)
app.listen(port)

